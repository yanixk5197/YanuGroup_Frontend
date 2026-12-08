import { useEffect, useState, type FormEvent } from 'react';
import { usePageMeta } from '@/hooks/usePageMeta';
import cartIcon from '@/assets/PicData/einkaufswagen.png';
import './ShopPage.css';

const API_BASE = 'https://yanu-group.com/api/shop';
const IMAGE_NOT_FOUND = 'https://upload.wikimedia.org/wikipedia/commons/a/a3/Image-not-found.png?20210521171500';
const MAX_CART_ITEMS = 10;

// Ersatz für webpacks require(`@/assets/${image}`): alle Assets als URL-Map
const assetUrls = import.meta.glob<string>('/src/assets/**/*.{png,jpg,jpeg,gif,webp,svg}', {
  eager: true,
  query: '?url',
  import: 'default',
});

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  quantity: number;
  sold_out: number | boolean;
  created_at: string;
  images: string[];
}

interface CartItem {
  id: number;
  name: string;
  price: string;
}

interface DiscountResponse {
  code: string;
  wert: number;
  isProcent: boolean;
  isActive: boolean;
}

interface OrderForm {
  vorname: string;
  nachname: string;
  tel: string;
  email: string;
  adresse: string;
  plz: string;
  ort: string;
  rabattcode: string;
}

const EMPTY_ORDER: OrderForm = {
  vorname: '',
  nachname: '',
  tel: '',
  email: '',
  adresse: '',
  plz: '',
  ort: '',
  rabattcode: '',
};

function getImageSrc(image: string | undefined): string {
  if (!image) return IMAGE_NOT_FOUND;
  if (image.startsWith('http://') || image.startsWith('https://')) return image;

  const url = assetUrls[`/src/assets/${image}`];
  if (!url) {
    console.warn(`Bild ${image} nicht gefunden!`);
    return IMAGE_NOT_FOUND;
  }
  return url;
}

function cartTotal(cart: CartItem[]): number {
  return cart.reduce((sum, item) => sum + (parseFloat(item.price) || 0), 0);
}

async function fetchDiscount(code: string): Promise<DiscountResponse> {
  const response = await fetch(`${API_BASE}/checkDiscount/${encodeURIComponent(code)}`);
  if (!response.ok) throw new Error('Server Error!');
  return response.json();
}

/** Liefert den Rabattbetrag in CHF für den gegebenen Warenkorb-Total, 0 wenn ungültig. */
async function calculateDiscount(code: string, total: number): Promise<number> {
  if (!code) return 0;
  try {
    const data = await fetchDiscount(code);
    if (!data.isActive) return 0;
    return data.isProcent ? total * (Number(data.wert) / 100) : Number(data.wert);
  } catch {
    return 0;
  }
}

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [order, setOrder] = useState<OrderForm>(EMPTY_ORDER);
  const [isCartVisible, setIsCartVisible] = useState(false);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [isDiscountApplied, setIsDiscountApplied] = useState(false);

  usePageMeta('YanuGroup - Shop');

  const totalPrice = cartTotal(cart);

  useEffect(() => {
    fetch(`${API_BASE}/items`)
      .then((response) => response.json())
      .then((data: Product[]) => setProducts(data))
      .catch((error) => {
        console.error('Fehler beim Laden der Produkte:', error);
        alert('Fehler beim Laden der Produkte.');
      });
  }, []);

  const updateOrder = (field: keyof OrderForm, value: string) => setOrder((o) => ({ ...o, [field]: value }));

  const applyCode = async (code: string, currentCart: CartItem[]) => {
    const discount = await calculateDiscount(code, cartTotal(currentCart));
    if (discount > 0) {
      setDiscountAmount(discount);
      setIsDiscountApplied(true);
      alert('Rabatt angewendet!');
    } else {
      alert('Ungültiger Rabattcode!');
      updateOrder('rabattcode', '');
    }
  };

  /**
   * @param recalculate true = Rabatt für den (geänderten) Warenkorb neu berechnen,
   *                    false = Rabatt-Button: anwenden bzw. entfernen
   */
  const toggleDiscount = async (recalculate: boolean, currentCart: CartItem[] = cart) => {
    if (currentCart.length === 0) {
      alert('Füge mindesten ein Produkt hinzu!');
      setIsDiscountApplied(false);
      return;
    }

    if (recalculate) {
      if (!order.rabattcode) return;
      await applyCode(order.rabattcode, currentCart);
    } else if (!isDiscountApplied) {
      if (!order.rabattcode) {
        alert('Bitte Rabattcode eingeben');
        return;
      }
      await applyCode(order.rabattcode, currentCart);
    } else {
      setDiscountAmount(0);
      setIsDiscountApplied(false);
      updateOrder('rabattcode', '');
      alert('Rabatt entfernt!');
    }
  };

  const addToCart = (product: Product) => {
    if (cart.length >= MAX_CART_ITEMS) {
      alert(`Maximal ${MAX_CART_ITEMS} Produkte im Warenkorb erlaubt!`);
      return;
    }
    alert(product.name + ' wurde zum Warenkorb hinzugefügt!');
    const newCart = [...cart, { id: product.id, name: product.name, price: product.price }];
    setCart(newCart);
    if (order.rabattcode) {
      void toggleDiscount(true, newCart);
    }
  };

  const removeFromCart = (item: CartItem) => {
    const index = cart.findIndex((cartItem) => cartItem.id === item.id);
    if (index === -1) return;
    const newCart = cart.filter((_, i) => i !== index);
    setCart(newCart);
    alert(item.name + ' wurde vom Warenkorb entfernt!');
    void toggleDiscount(true, newCart);
  };

  const submitOrder = async (event: FormEvent) => {
    event.preventDefault();

    if (cart.length === 0) {
      alert('Füge mindestens ein Produkt hinzu!');
      return;
    }

    if (!order.nachname || !order.tel || !order.adresse || !order.plz || !order.ort) {
      alert('Bitte fülle alle Pflichtfelder aus!');
      return;
    }

    if (order.rabattcode) {
      try {
        const data = await fetchDiscount(order.rabattcode);
        if (!data.isActive) {
          alert('Ungültiger Rabattcode!');
          location.reload();
          return;
        }
        setDiscountAmount(data.isProcent ? totalPrice * (Number(data.wert) / 100) : Number(data.wert));
        setIsDiscountApplied(true);
      } catch (err) {
        alert('Server Error!');
        console.error(err);
        return;
      }
    }

    const payload = {
      vorname: order.vorname || '',
      nachname: order.nachname,
      phone: order.tel,
      email: order.email || '',
      adresse: order.adresse,
      plz: parseInt(order.plz, 10),
      ort: order.ort,
      produktid: cart.map((item) => item.id),
      rabattcode: order.rabattcode,
    };

    try {
      const orderResponse = await fetch(`${API_BASE}/orders`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (orderResponse.ok) {
        alert('Bestellung erfolgreich!');
        setCart([]);
        setOrder(EMPTY_ORDER);
        setIsCartVisible((v) => !v);
        setDiscountAmount(0);
        setIsDiscountApplied(false);
      } else {
        const errData = await orderResponse.json().catch(() => null);
        alert('Server Error: ' + (errData?.error || 'Bestellung konnte nicht gespeichert werden!'));
        console.error('Fehler vom Server:', errData);
      }
    } catch (err) {
      alert('Server Error beim Senden der Bestellung!');
      console.error(err);
    }
  };

  return (
    <div className="page-shop">
      <div className="shop-app">
        <div id="products">
          <div className="skibidihaha">
            <hr />
            <h2>YanuGroupShop</h2>
            <hr />
          </div>
          <div className="product-list">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <img src={getImageSrc(product.images[0])} style={{ borderRadius: '7.5px' }} alt={product.name} />
                <div className="text-container">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                </div>
                <div className="chf-container">
                  <p>{product.price} CHF</p>
                </div>
                <button onClick={() => addToCart(product)} disabled={Boolean(product.sold_out)}>
                  {product.sold_out ? 'Ausverkauft' : 'In Warenkorb'}
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className={`cart-popup${isCartVisible ? ' open' : ''}`}>
          <h2 className="acab">Warenkorb:</h2>
          <hr />
          <div className="drachenlord">
            <div className="items-warenkorb">
              {cart.map((item, i) => (
                <div key={`${item.id}-${i}`} className="cart-item">
                  <p>
                    {item.name} - {item.price} CHF
                  </p>
                  <button onClick={() => removeFromCart(item)}>Entfernen</button>
                </div>
              ))}
            </div>
            <hr />
            <p className="acci">Gesamt: {totalPrice.toFixed(2)} CHF</p>
          </div>
          <form onSubmit={submitOrder}>
            <div className="dadescheiss">
              <div className="name-row">
                <input
                  value={order.vorname}
                  onChange={(e) => updateOrder('vorname', e.target.value)}
                  type="text"
                  placeholder="Vorname (Optional)"
                  maxLength={50}
                />
                <input
                  value={order.nachname}
                  onChange={(e) => updateOrder('nachname', e.target.value)}
                  type="text"
                  placeholder="Nachname"
                  maxLength={25}
                  required
                />
              </div>

              <input
                value={order.tel}
                onChange={(e) => updateOrder('tel', e.target.value)}
                type="tel"
                placeholder="Telefon"
                maxLength={100}
                required
              />
              <input
                value={order.email}
                onChange={(e) => updateOrder('email', e.target.value)}
                type="email"
                placeholder="E-Mail (Optional)"
                maxLength={100}
              />
              <input
                value={order.adresse}
                onChange={(e) => updateOrder('adresse', e.target.value)}
                type="text"
                placeholder="Adresse"
                maxLength={100}
                required
              />

              <div className="name-row">
                <input
                  value={order.plz}
                  onChange={(e) => updateOrder('plz', e.target.value)}
                  type="number"
                  placeholder="PLZ"
                  required
                />
                <input
                  value={order.ort}
                  onChange={(e) => updateOrder('ort', e.target.value)}
                  type="text"
                  placeholder="Ort"
                  maxLength={100}
                  required
                />
              </div>

              <div className="rabatt-row">
                <input
                  value={order.rabattcode}
                  onChange={(e) => updateOrder('rabattcode', e.target.value)}
                  type="text"
                  placeholder="RabattCode (Optional)"
                  maxLength={100}
                  disabled={isDiscountApplied}
                />
                <button type="button" onClick={() => void toggleDiscount(false)}>
                  {isDiscountApplied ? 'Rabatt entfernen' : 'Rabatt anwenden'}
                </button>
              </div>

              {isDiscountApplied && <p>Rabatt: {discountAmount.toFixed(2)} CHF</p>}
              {isDiscountApplied && <p>Endpreis: {(totalPrice - discountAmount).toFixed(2)} CHF</p>}

              <button type="submit">Bestellung abschicken</button>
            </div>
          </form>
        </div>

        <button onClick={() => setIsCartVisible((v) => !v)} className={`cart-toggle${isCartVisible ? ' move-left' : ''}`}>
          <img src={cartIcon} alt="Warenkorb" />
        </button>
      </div>
    </div>
  );
}
