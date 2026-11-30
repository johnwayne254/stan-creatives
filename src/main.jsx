import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, Menu, Plus, Search, ShoppingBag, Sparkles, Upload, X } from 'lucide-react';
import './styles.css';
import AdminDashboard from './AdminDashboard';
import Product3DViewer from './Product3DViewer';
import { supabase } from './lib/supabase';

const products = [
  { id: 1, name: 'Good Energy Tee', type: 'T-Shirts', price: 1800, tag: 'BESTSELLER', color: 'Cream', colors: ['#e9e3d8','#111111','#6d756b'], image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85', design: 'GOOD ENERGY', desc: 'An easy everyday tee, ready to wear as-is or make your own.' },
  { id: 2, name: 'Offline Hoodie', type: 'Hoodies', price: 4200, tag: 'NEW DROP', color: 'Black', colors: ['#171717','#e9e3d8','#87918a'], image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85', design: 'OFFLINE', desc: 'A relaxed heavyweight layer with room for your personal design.' },
  { id: 3, name: 'Everyday Tote', type: 'Accessories', price: 1200, tag: 'EASY CARRY', color: 'Natural', colors: ['#c9b99c','#111111'], image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&q=85', design: 'TAKE IT EASY', desc: 'A durable canvas tote for everyday errands, books and everything in between.' },
  { id: 4, name: 'No Rules Tee', type: 'T-Shirts', price: 2000, tag: 'LIMITED', color: 'White', colors: ['#f2f0eb','#111111','#a5a5a5'], image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=900&q=85', design: 'NO RULES', desc: 'A clean canvas for bold ideas and custom prints.' },
  { id: 5, name: 'Studio Crew', type: 'Sweatshirts', price: 3500, tag: 'STUDIO PICK', color: 'Grey', colors: ['#9b9b9b','#111111','#e7dfd2'], image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85', design: 'STAN STUDIO', desc: 'Your go-to layer for comfort and custom creativity.' },
  { id: 6, name: 'Made Different Tote', type: 'Accessories', price: 1400, tag: 'NEW', color: 'Natural', colors: ['#c9b99c','#111111'], image: import.meta.env.BASE_URL + 'mini-canvas-tote.webp', design: 'MADE DIFFERENT', desc: 'A simple canvas tote made to carry your artwork.' },
  { id: 7, name: 'Weekend Oversized Tee', type: 'T-Shirts', price: 2400, tag: 'OVERSIZED FIT', color: 'Washed Black', colors: ['#252525','#d8d2c8','#6d756b'], image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=900&q=85', design: 'WEEKEND', desc: 'A relaxed oversized tee with extra room and a streetwear-inspired fit.' },
  { id: 8, name: 'Studio Graphic Tee', type: 'T-Shirts', price: 2200, tag: 'GRAPHIC DROP', color: 'White', colors: ['#f2f0eb','#111111','#9b9b9b'], image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85', design: 'STUDIO', desc: 'A graphic-ready tee for your favourite artwork, phrase or idea.' },
  { id: 9, name: 'Classic Heavy Tee', type: 'T-Shirts', price: 2500, tag: 'PREMIUM COTTON', color: 'Natural', colors: ['#e9e3d8','#111111','#6d756b'], image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85', design: 'CLASSIC', desc: 'A heavier everyday tee with a clean shape and premium feel.' },
  { id: 10, name: 'Daily Zip Hoodie', type: 'Hoodies', price: 4800, tag: 'ZIP-UP', color: 'Grey', colors: ['#9b9b9b','#171717','#e9e3d8'], image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85', design: 'DAILY', desc: 'A versatile zip layer for your own logo, print or artwork.' },
  { id: 11, name: 'Heavyweight Hoodie', type: 'Hoodies', price: 5200, tag: 'HEAVYWEIGHT', color: 'Black', colors: ['#171717','#e9e3d8','#87918a'], image: 'https://images.unsplash.com/photo-1572495641004-28421ae2f7b5?auto=format&fit=crop&w=900&q=85', design: 'HEAVY', desc: 'A cosy heavyweight hoodie designed for custom prints and embroidery.' },
  { id: 12, name: 'Relaxed Crewneck', type: 'Sweatshirts', price: 3900, tag: 'RELAXED FIT', color: 'Cream', colors: ['#e9e3d8','#171717','#9b9b9b'], image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=900&q=85', design: 'RELAXED', desc: 'A simple crewneck sweatshirt that can be made personal with your design.' },
  { id: 13, name: 'Everyday Canvas Shopper', type: 'Accessories', price: 1600, tag: 'CANVAS CARRY', color: 'Natural', colors: ['#c9b99c','#111111'], image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85', design: 'EVERYDAY', desc: 'A practical canvas shopper for daily essentials and custom artwork.' },
  { id: 14, name: 'Mini Canvas Tote', type: 'Accessories', price: 1300, tag: 'SMALL FORMAT', color: 'Natural', colors: ['#c9b99c','#111111','#e9e3d8'], image: import.meta.env.BASE_URL + 'mini-canvas-tote.webp', design: 'MINI', desc: 'A compact canvas tote with room for a simple custom design.' },
  { id: 15, name: 'Team & Event Tee Pack', type: 'Merchandise', price: 1800, tag: 'BULK ORDERS', color: 'White', colors: ['#f2f0eb','#111111','#6d756b'], image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85', design: 'TEAM', desc: 'Custom apparel for teams, events, clubs, and group celebrations. Bulk pricing available.' },
  { id: 16, name: 'Business Merch Starter', type: 'Merchandise', price: 2500, tag: 'BRAND MERCH', color: 'Black', colors: ['#171717','#e9e3d8','#6d756b'], image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85', design: 'BRAND', desc: 'A starting point for branded merchandise, staff apparel and promotional pieces.' },
];

const productFallback = (product) => {
  const isTote = product.type === 'Accessories';
  const isLayer = ['Hoodies','Sweatshirts'].includes(product.type);
  const garment = isTote ? '<path d="M34 45h132v145H34z" fill="#c7b89b" stroke="#82755e" stroke-width="3"/><path d="M61 52V28c0-28 78-28 78 0v24" fill="none" stroke="#82755e" stroke-width="9" stroke-linecap="round"/>' : isLayer ? '<path d="M65 40 40 52 12 95l32 20 19-24v106h76V91l19 24 32-20-28-43-25-12c-7 23-47 23-54 0z" fill="#737875" stroke="#454a47" stroke-width="3"/><path d="M88 42v38m24-38v38" stroke="#454a47" stroke-width="3"/>' : '<path d="M64 42 38 55 12 96l31 19 20-24v106h76V91l20 24 31-20-26-40-27-13c-8 24-47 24-55 0z" fill="#d8d2c8" stroke="#888177" stroke-width="3"/>';
  const label = (product.name || 'STAN CREATIVES').replace(/[&<>\"']/g, '');
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 240"><rect width="200" height="240" fill="#e8e3da"/>' + garment + '<text x="100" y="218" font-family="Arial,sans-serif" font-size="10" font-weight="700" letter-spacing="1" text-anchor="middle" fill="#383630">' + label + '</text><text x="100" y="230" font-family="Arial,sans-serif" font-size="7" letter-spacing="2" text-anchor="middle" fill="#77736a">STAN CREATIVES</text></svg>';
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
};
const handleProductImageError = (product) => (e) => { e.currentTarget.onerror = null; e.currentTarget.src = productFallback(product); };
const editorialFallback = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 900 1100"><rect width="900" height="1100" fill="#f0efeb"/><path d="M300 230 210 300 100 480l120 80 80-90v390h300V470l80 90 120-80-110-180-100-55c-45 90-245 90-290 0z" fill="#d7d5cf" stroke="#b9b7b0" stroke-width="8"/><text x="450" y="990" text-anchor="middle" font-family="Arial" font-size="32" letter-spacing="8" fill="#777">STAN CREATIVES</text></svg>');
const handleEditorialImageError = (e) => { e.currentTarget.onerror = null; e.currentTarget.src = editorialFallback; };

const money = (amount, currency) => currency === 'USD' ? `$${(amount / 130).toFixed(2)}` : `KSh ${amount.toLocaleString('en-KE')}`;

function App() {
  const [currency, setCurrency] = useState('KES');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selected, setSelected] = useState(null);
  const [showcaseProductId, setShowcaseProductId] = useState(products[0].id);
  const showcaseProduct = products.find(p => p.id === showcaseProductId) || products[0];
  const [showcaseColor, setShowcaseColor] = useState(products[0].colors[0]);
  const [showcaseSize, setShowcaseSize] = useState('M');
  const [showcaseQty, setShowcaseQty] = useState(1);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState(null);
  const [productQty, setProductQty] = useState(1);
  const [personalizeOpen, setPersonalizeOpen] = useState(false);
  const [personalText, setPersonalText] = useState('');
  const [personalPlacement, setPersonalPlacement] = useState('Front');
  const [personalArtwork, setPersonalArtwork] = useState(null);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen,setCheckoutOpen]=useState(false);
  const [checkoutComplete,setCheckoutComplete]=useState(null);
  const [checkoutForm,setCheckoutForm]=useState({name:'',email:'',phone:'',address:'',city:'',notes:'',payment:'Manual M-Pesa Till / Paybill'});const [adminOpen,setAdminOpen]=useState(false);
  const [customOpen, setCustomOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [customFile, setCustomFile] = useState(null);
  const [customArtworkPreview, setCustomArtworkPreview] = useState('');
  const [customTextColor, setCustomTextColor] = useState('#111111');
  const [customPrintWidth, setCustomPrintWidth] = useState(24);
  const [customOffsetX, setCustomOffsetX] = useState(0);
  const [customOffsetY, setCustomOffsetY] = useState(0);
  const [showPrintGuides, setShowPrintGuides] = useState(true);
  const [customQuoteName, setCustomQuoteName] = useState('');
  const [customQuoteEmail, setCustomQuoteEmail] = useState('');
  const [customQuotePhone, setCustomQuotePhone] = useState('');
  const [customProduct, setCustomProduct] = useState(products[0]);
  const [customColor, setCustomColor] = useState(products[0].colors[0]);
  const [customSize, setCustomSize] = useState('M');
  const [customText, setCustomText] = useState('YOUR DESIGN');
  const [customPlacement, setCustomPlacement] = useState('Front');
  const [customSubmitted, setCustomSubmitted] = useState(false);
  const railRef = useRef(null);
  const railPaused = useRef(false);
  const railTimer = useRef(null);
  const categories = ['All', 'T-Shirts', 'Hoodies', 'Sweatshirts', 'Accessories', 'Merchandise'];
  const filtered = useMemo(() => products.filter(p => (activeCategory === 'All' || p.type === activeCategory) && p.name.toLowerCase().includes(searchTerm.toLowerCase())), [activeCategory, searchTerm]);
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const addToCart = (product, options = {}) => {
    const key = `${product.id}-${options.size || 'OS'}-${options.color || product.color}-${options.personalization?.text || ''}-${options.personalization?.placement || ''}`;
    setCart(prev => {
      const found = prev.find(x => x.key === key);
      if (found) return prev.map(x => x.key === key ? { ...x, qty: x.qty + 1 } : x);
      return [...prev, { key, ...product, qty: 1, size: options.size || 'OS', color: options.color || product.color, personalization: options.personalization || null }];
    });
    setSelected(null); setProductQty(1); setCartOpen(true);
  };
  const changeQty = (key, delta) => setCart(prev => prev.map(item => item.key === key ? { ...item, qty: item.qty + delta } : item).filter(item => item.qty > 0));
  const scrollRail = direction => railRef.current?.scrollBy({ left: direction * 430, behavior: 'smooth' });
  useEffect(() => { const rail = railRef.current; if (!rail || filtered.length < 2) return; const advance = () => { if (railPaused.current || document.hidden) return; const first = rail.querySelector('.rail-card'); if (!first) return; const styles = window.getComputedStyle(rail); const gap = parseFloat(styles.columnGap || styles.gap || '0') || 0; const step = first.getBoundingClientRect().width + gap; const half = rail.scrollWidth / 2; if (rail.scrollLeft + step >= half - 2) rail.scrollTo({ left: rail.scrollLeft - half, behavior: 'instant' }); rail.scrollBy({ left: step, behavior: 'smooth' }); }; railTimer.current = window.setInterval(advance, 5000); return () => window.clearInterval(railTimer.current); }, [filtered.length, activeCategory, searchTerm]);
  const submitCheckout=async e=>{e.preventDefault();try{const {data,error}=await supabase.rpc('create_guest_order',{payload:{customer_name:checkoutForm.name,email:checkoutForm.email,phone:checkoutForm.phone,delivery_address:checkoutForm.address,delivery_city:checkoutForm.city,delivery_notes:checkoutForm.notes,currency,exchange_rate_kes_per_usd:130,items:cart.map(item=>({name:item.name,quantity:item.qty,size:item.size,colour:item.color,personalisation:item.personalization||{}}))}});if(error)throw error;const order={id:data.order_number,customer:{...checkoutForm},items:cart,subtotal:data.display_total,currency,totalKes:data.total_kes,status:'Awaiting manual payment confirmation'};setCheckoutComplete(order);setCheckoutOpen(false);setCartOpen(false);}catch(err){alert(err.message||'Could not place your order. Please try again.')}};

  return <>
    <div className="announcement">MADE FOR YOUR EVERYDAY. MADE IN KENYA. <span>DESIGN YOUR OWN ↗</span></div>
    <header className="site-header">
      <button className="mobile-trigger icon-btn" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu"><Menu size={21}/></button>
      <a href={import.meta.env.BASE_URL} className="brand-logo" aria-label="Stan Creatives home"><img src={`${import.meta.env.BASE_URL}stan-creatives-logo.svg`} alt="Stan Creatives" onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement.classList.add("logo-fallback"); e.currentTarget.parentElement.setAttribute("aria-label", "Stan Creatives"); }}/><span className="logo-fallback-text">STAN <b>CREATIVES</b></span></a>
      <nav className={mobileMenu ? 'main-nav open' : 'main-nav'}>
        <a href="#3d-shop" onClick={() => setMobileMenu(false)}>Shop</a><a href="#african-edit" onClick={() => setMobileMenu(false)}>Design archive</a><a href="#custom" onClick={() => setMobileMenu(false)}>Custom Studio</a><a href="#story" onClick={() => setMobileMenu(false)}>Our story</a>
      </nav>
      <div className="header-actions">
        <button className="currency-switch" onClick={() => setCurrency(currency === 'KES' ? 'USD' : 'KES')}>{currency} <span>⌄</span></button>
        <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(!searchOpen)}><Search size={19}/></button>
        <button className="bag-btn" onClick={() => setCartOpen(true)} aria-label="Open shopping bag"><ShoppingBag size={19}/><span>{cartCount}</span></button>
      </div>
    </header>
    {searchOpen && <div className="search-bar"><Search size={18}/><input autoFocus placeholder="Search designs and products..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}/><button onClick={() => {setSearchOpen(false);setSearchTerm('')}}><X size={18}/></button></div>}
    <main>
      <section className="stan-hero">
        <div className="stan-hero-copy">
          <p className="eyebrow"><span className="dot"/> STAN CREATIVES STUDIO</p>
          <h1>Wear what<br/><em>you imagine.</em></h1>
          <p className="stan-hero-intro">Kenyan creativity, everyday streetwear and African-inspired details. Find your piece, choose your finish, and make it yours.</p>
          <div className="stan-hero-actions">
            <a className="button button-dark" href="#3d-shop">EXPLORE THE COLLECTION <ArrowRight size={16}/></a>
            <button className="stan-text-link" onClick={()=>setCustomOpen(true)}>CREATE A CUSTOM DESIGN <ArrowUpRight size={16}/></button>
          </div>
          <div className="stan-hero-proof"><span><b>16</b> pieces to explore</span><i></i><span>Designed with Kenyan style in mind</span></div>
        </div>
        <div className="stan-hero-image">
          <img src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1200&q=88" alt="Contemporary streetwear styling" onError={handleEditorialImageError}/>
          <div className="stan-hero-image-note"><span>THE STAN EDIT</span><b>YOUR STYLE.<br/>YOUR STORY.</b></div>
        </div>
      </section>
      <nav className="stan-category-shortcuts" aria-label="Shop by category">
        <span>SHOP YOUR STYLE</span>
        <button onClick={()=>{setShowcaseProductId(1);document.getElementById('3d-shop')?.scrollIntoView({behavior:'smooth'})}}>T-SHIRTS <ArrowUpRight size={13}/></button>
        <button onClick={()=>{setShowcaseProductId(2);document.getElementById('3d-shop')?.scrollIntoView({behavior:'smooth'})}}>HOODIES <ArrowUpRight size={13}/></button>
        <button onClick={()=>{setShowcaseProductId(3);document.getElementById('3d-shop')?.scrollIntoView({behavior:'smooth'})}}>ACCESSORIES <ArrowUpRight size={13}/></button>
        <button onClick={()=>{setShowcaseProductId(15);document.getElementById('3d-shop')?.scrollIntoView({behavior:'smooth'})}}>TEAM & BUSINESS <ArrowUpRight size={13}/></button>
      </nav>
      <section className="interactive-shop stan-showroom" id="3d-shop">
        <div className="interactive-shop-topline"><p className="eyebrow"><span className="dot"/> STAN CREATIVES / DIGITAL SHOWROOM</p><span>THE COLLECTION &nbsp; / &nbsp; 16 PIECES</span></div>
        <div className="interactive-shop-heading"><div><p className="interactive-shop-kicker">THE STAN SHOWROOM · PRICES IN KENYAN SHILLINGS</p><h2>Wear the <em>brand.</em></h2></div><p>Shop in KSh, preview your piece in 3D, choose your colour and size, then add it to your bag. Custom orders are welcome too.</p></div>
        <div className="stan-showroom-layout">
          <aside className="stan-product-list" aria-label="Select a product">
            <div className="stan-list-heading"><span>01 / SELECT A PIECE</span><span>{String(showcaseProduct.id).padStart(2,'0')} OF 16</span></div>
            {products.map(p=><button type="button" key={p.id} className={showcaseProduct.id===p.id?'selected':''} onClick={()=>{setShowcaseProductId(p.id);setShowcaseColor(p.colors[0]);setShowcaseSize('M');setShowcaseQty(1)}}><span className="stan-product-swatch" style={{background:p.colors[0]}}/><span className="stan-product-list-copy"><b>{p.name}</b><small>{p.type} · {money(p.price,currency)}</small></span><ArrowUpRight size={15}/></button>)}
          </aside>
          <div className="stan-showroom-stage">
            <div className="stan-stage-top"><span>LIVE 3D PRODUCT VIEW</span><span><i/> DRAG TO ROTATE</span></div>
            <div className="interactive-shop-viewer"><Product3DViewer product={showcaseProduct} colour={showcaseColor}/></div>
            <div className="stan-stage-bottom"><span>FRONT / SIDE / BACK / DETAIL</span><span>SCROLL TO ZOOM</span></div>
          </div>
          <aside className="stan-showroom-product">
            <div className="stan-product-index">STAN CREATIVES &nbsp; / &nbsp; {String(showcaseProduct.id).padStart(3,'0')}</div>
            <p className="eyebrow">{showcaseProduct.type.toUpperCase()} &nbsp;·&nbsp; {showcaseProduct.tag}</p>
            <h3>{showcaseProduct.name}</h3>
            <strong className="stan-product-price">{money(showcaseProduct.price,currency)}</strong>
            <p className="stan-product-description">{showcaseProduct.desc}</p>
            <div className="stan-option-block"><div className="stan-option-label"><span>COLOUR</span><b>{showcaseProduct.colors.indexOf(showcaseColor)+1} / {showcaseProduct.colors.length}</b></div><div className="stan-colour-options">{showcaseProduct.colors.map((color,i)=><button type="button" key={color} aria-label={'Choose colour '+(i+1)} title={'Colour '+(i+1)} className={showcaseColor===color?'chosen':''} style={{background:color}} onClick={()=>setShowcaseColor(color)}/>)}</div></div>
            {showcaseProduct.type!=='Accessories' && <div className="stan-option-block"><div className="stan-option-label"><span>SIZE</span><button type="button" onClick={()=>setSizeGuideOpen(!sizeGuideOpen)}>SIZE GUIDE {sizeGuideOpen?'−':'+'}</button></div><div className="stan-size-options">{['S','M','L','XL','XXL'].map(size=><button type="button" key={size} className={showcaseSize===size?'chosen':''} onClick={()=>setShowcaseSize(size)}>{size}</button>)}</div>{sizeGuideOpen&&<p className="stan-size-note">Approximate chest measurements: S 36–38 in · M 38–40 in · L 40–42 in · XL 42–44 in · XXL 44–46 in. Confirm final garment measurements before production.</p>}</div>}
            <div className="stan-quantity-row"><span>QUANTITY</span><div><button type="button" aria-label="Decrease quantity" onClick={()=>setShowcaseQty(Math.max(1,showcaseQty-1))}>−</button><b>{showcaseQty}</b><button type="button" aria-label="Increase quantity" onClick={()=>setShowcaseQty(Math.min(20,showcaseQty+1))}>+</button></div></div>
            <button className="button button-lime full stan-add-button" onClick={()=>{for(let i=0;i<showcaseQty;i++)addToCart(showcaseProduct,{size:showcaseProduct.type==='Accessories'?'OS':showcaseSize,color:showcaseColor})}}>ADD TO BAG — {money(showcaseProduct.price*showcaseQty,currency)} <ShoppingBag size={17}/></button>
            <button className="interactive-shop-custom" onClick={()=>{setCustomProduct(showcaseProduct);setCustomColor(showcaseColor);setCustomSize(showcaseSize);setCustomOpen(true)}}><Sparkles size={15}/> CUSTOMISE THIS ITEM</button>
            <p className="stan-showroom-footnote">A preview to help you choose. Final garment and print details are confirmed with your order.</p>
          </aside>
        </div>
      </section>


      <section className="african-edit" id="african-edit">
        <div className="african-edit-heading">
          <div><p className="eyebrow">THE STAN EDIT / MADE FOR HERE</p><h2>Wear your roots.<br/><em>Make your mark.</em></h2></div>
          <p>Everyday pieces with an African point of view. Explore the T-shirts, hoodies and carry-alls that inspire the Stan look, then make a version that feels like you.</p>
        </div>
        <div className="african-edit-grid">
          <article className="african-design-card"><a className="design-photo" href="#3d-shop" onClick={()=>setShowcaseProductId(1)}><img src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1000&q=88" alt="Cotton T-shirt product photography" loading="lazy"/><span>01 / EVERYDAY TEE</span></a><div className="design-card-meta"><div><span>TEE / CITY CULTURE</span><h3>Nairobi State of Mind</h3><p>Clean everyday silhouettes with room for a bold local statement.</p></div><button onClick={()=>{setCustomProduct(products[0]);setCustomColor(products[0].colors[0]);setCustomOpen(true)}}>CUSTOMISE <ArrowUpRight size={15}/></button></div></article>
          <article className="african-design-card"><a className="design-photo" href="#3d-shop" onClick={()=>setShowcaseProductId(2)}><img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=88" alt="Hoodie apparel product photography" loading="lazy"/><span>02 / HEAVY LAYER</span></a><div className="design-card-meta"><div><span>HOODIE / HERITAGE</span><h3>Roots Run Deep</h3><p>Comfort-first layers with geometric pattern and heritage-inspired detail.</p></div><button onClick={()=>{setCustomProduct(products[1]);setCustomColor(products[1].colors[0]);setCustomOpen(true)}}>CUSTOMISE <ArrowUpRight size={15}/></button></div></article>
          <article className="african-design-card"><a className="design-photo" href="#3d-shop" onClick={()=>setShowcaseProductId(3)}><img src="https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=1000&q=88" alt="Canvas tote bag product photography" loading="lazy"/><span>03 / DAILY CARRY</span></a><div className="design-card-meta"><div><span>TOTE / COASTAL MOOD</span><h3>Pole Pole</h3><p>A useful everyday carry inspired by the ease of the Swahili coast.</p></div><button onClick={()=>{setCustomProduct(products[2]);setCustomColor(products[2].colors[0]);setCustomOpen(true)}}>CUSTOMISE <ArrowUpRight size={15}/></button></div></article>
          <article className="african-design-card"><a className="design-photo" href="#3d-shop" onClick={()=>setShowcaseProductId(4)}><img src="https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=1000&q=88" alt="Graphic T-shirt product photography" loading="lazy"/><span>04 / GRAPHIC TEE</span></a><div className="design-card-meta"><div><span>TEE / KISWAHILI</span><h3>Hapa Ni Home</h3><p>A simple statement celebrating the places and people that make home.</p></div><button onClick={()=>{setCustomProduct(products[3]);setCustomColor(products[3].colors[0]);setCustomOpen(true)}}>CUSTOMISE <ArrowUpRight size={15}/></button></div></article>
          <article className="african-design-card"><a className="design-photo" href="#3d-shop" onClick={()=>setShowcaseProductId(11)}><img src="https://images.unsplash.com/photo-1572495641004-28421ae2f7b5?auto=format&fit=crop&w=1000&q=88" alt="Dark heavyweight hoodie product photography" loading="lazy"/><span>05 / STATEMENT LAYER</span></a><div className="design-card-meta"><div><span>HOODIE / COLOUR</span><h3>Colour Has a Voice</h3><p>Bring the energy of East African colour into a piece made for daily wear.</p></div><button onClick={()=>{setCustomProduct(products[10]);setCustomColor(products[10].colors[0]);setCustomOpen(true)}}>CUSTOMISE <ArrowUpRight size={15}/></button></div></article>
          <article className="african-design-card"><a className="design-photo" href="#3d-shop" onClick={()=>setShowcaseProductId(6)}><img src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=1000&q=88" alt="Canvas shopper bag product photography" loading="lazy"/><span>06 / CANVAS SHOPPER</span></a><div className="design-card-meta"><div><span>TOTE / NAIROBI ENERGY</span><h3>Twende Kazi</h3><p>Everyday utility with a little Nairobi hustle in the details.</p></div><button onClick={()=>{setCustomProduct(products[5]);setCustomColor(products[5].colors[0]);setCustomOpen(true)}}>CUSTOMISE <ArrowUpRight size={15}/></button></div></article>
        </div>
        <p className="african-edit-note">Photography is used as product-style inspiration. Final prints, colours and artwork are created or confirmed with you before production.</p>
      </section>
      <section className="custom-banner" id="custom"><div className="custom-image"><img src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=85" alt="Custom printed apparel" onError={handleEditorialImageError}/></div><div className="custom-copy"><p className="eyebrow">02 / MAKE IT YOURS</p><h2>Your idea.<br/><em>On a product.</em></h2><p>Choose what you want to customize, send us your artwork or inspiration, and our studio will help turn it into a finished piece.</p><ul><li><Check size={16}/> Artwork or inspiration welcome</li><li><Check size={16}/> Single pieces and small batches</li><li><Check size={16}/> Help from our design team</li></ul><button className="button button-dark" onClick={() => setCustomOpen(true)}>START YOUR DESIGN <ArrowUpRight size={16}/></button></div></section>

      <section className="story-section" id="story">
        <div className="story-mark">SC<span>✳</span></div>
        <div className="story-main"><p className="eyebrow">04 / STAN CREATIVES · KENYA</p><h2>Not just merch.<br/><em>Make it yours.</em></h2><p>Stan Creatives makes custom-designed clothing and merchandise for people, teams, businesses and creators. From one statement tee to a full team collection, we help bring your idea to life.</p><a href="#custom">LET'S MAKE SOMETHING <ArrowUpRight size={15}/></a></div>
        <div className="story-side">CREATIVITY<br/>IS ALWAYS<br/><span>IN SEASON.</span><small>DESIGNED WITH KENYAN ENERGY</small></div>
      </section>

    </main>
    <footer className="footer"><a href={import.meta.env.BASE_URL} className="brand-logo footer-brand" aria-label="Stan Creatives home"><img src={`${import.meta.env.BASE_URL}stan-creatives-logo.svg`} alt="Stan Creatives" onError={e => { e.currentTarget.style.display = "none"; e.currentTarget.parentElement.classList.add("logo-fallback"); }}/><span className="logo-fallback-text">STAN <b>CREATIVES</b></span></a><p>CUSTOM MERCH. KENYAN CREATIVE ENERGY.</p><div><a href="#shop">SHOP</a><a href="#custom">CUSTOM ORDERS</a><a href="#story">ABOUT</a><a href="mailto:hello@stancreatives.com">CONTACT</a></div><small>© 2026 STAN CREATIVES. MADE WITH INTENTION IN KENYA.</small></footer>

    {selected && (
      <div className="overlay" onClick={() => setSelected(null)}>
        <div className="modal product-modal" onClick={(e) => e.stopPropagation()}>
          <button className="close-btn" onClick={() => setSelected(null)}><X /></button>
          <div className="product-modal-image-wrap product-modal-3d-wrap"><Product3DViewer product={selected} colour={selectedColor || selected.color}/><span className="product-modal-tag">{selected.tag}</span><div className="product-modal-image-caption">STAN CREATIVES / PRODUCT NO. {String(selected.id).padStart(3,'0')}</div></div>
          <div className="modal-info product-modal-info">
            <p className="eyebrow">{selected.type.toUpperCase()} / MADE TO PERSONALIZE</p>
            <h2>{selected.name}</h2>
            <strong className="product-modal-price">{money(selected.price, currency)}</strong>
            <p className="product-modal-description">{selected.desc}</p>
            <div className="product-detail-pills"><span>DESIGNED FOR EVERYDAY</span><span>PERSONALIZE IT</span></div>
            <div className="product-option-head"><label>SIZE</label><button type="button" className="size-guide-link" onClick={()=>setSizeGuideOpen(!sizeGuideOpen)}>SIZE GUIDE +</button></div>
            <div className="size-options">{['S', 'M', 'L', 'XL', 'XXL'].map(size=><button key={size} className={'size-option '+(selectedSize===size?'chosen':'')} onClick={()=>setSelectedSize(size)}>{size}</button>)}</div>
            {sizeGuideOpen && <div className="size-guide-panel"><strong>SIZE GUIDE (APPROX.)</strong><table><thead><tr><th>SIZE</th><th>CHEST</th><th>LENGTH</th></tr></thead><tbody>{[['S','36–38','26'],['M','38–40','27'],['L','40–42','28'],['XL','42–44','29'],['XXL','44–46','30']].map(row=><tr key={row[0]}>{row.map(cell=><td key={cell}>{cell}</td>)}</tr>)}</tbody></table><small>Measurements are approximate and may vary by garment.</small></div>}
            <label className="product-color-label">COLOUR <span>{selectedColor || selected.color}</span></label>
            <div className="swatches product-modal-swatches">{selected.colors.map(color=><button key={color} style={{background:color}} aria-label={'Choose '+color} onClick={()=>setSelectedColor(color)} className={selectedColor===color?'chosen':''}/>)}</div>
            <div className="product-quantity"><label>QUANTITY</label><div><button onClick={()=>setProductQty(Math.max(1,productQty-1))} aria-label="Decrease quantity">−</button><span>{productQty}</span><button onClick={()=>setProductQty(productQty+1)} aria-label="Increase quantity">+</button></div></div>
            <button className="button button-dark full product-add-button" onClick={()=>{addToCart(selected,{size:selectedSize,color:selectedColor||selected.color,personalization:personalizeOpen?{text:personalText,placement:personalPlacement,artworkName:personalArtwork?.name||''}:null});for(let i=1;i<productQty;i++)addToCart(selected,{size:selectedSize,color:selectedColor||selected.color,personalization:personalizeOpen?{text:personalText,placement:personalPlacement,artworkName:personalArtwork?.name||''}:null});}}>ADD TO BAG — {money(selected.price*productQty,currency)} <ShoppingBag size={16}/></button>
            <div className="product-personalize">
              <button type="button" className="personalize-toggle" onClick={()=>setPersonalizeOpen(!personalizeOpen)}><span>ADD PERSONALIZATION</span><span>{personalizeOpen?'−':'+'}</span></button>
              {personalizeOpen && <div className="personalize-fields">
                <label>DESIGN TEXT<input value={personalText} maxLength={30} onChange={e=>setPersonalText(e.target.value)} placeholder="e.g. Your name or short phrase"/></label>
                <label>PRINT PLACEMENT<select value={personalPlacement} onChange={e=>setPersonalPlacement(e.target.value)}><option>Front</option><option>Back</option><option>Left chest</option><option>Full front</option></select></label>
                <label>ARTWORK (OPTIONAL)<div className="personalize-upload"><Upload size={16}/><span>{personalArtwork?personalArtwork.name:'Upload artwork'}</span><input type="file" accept=".png,.jpg,.jpeg,.svg,.pdf" onChange={e=>setPersonalArtwork(e.target.files?.[0]||null)}/></div></label>
                <small>Personalization details will be saved with your bag item. Artwork is not uploaded to the server yet.</small>
              </div>}
            </div>
            <p className="product-modal-footnote">Need a larger order or a special design? <button onClick={()=>{setCustomProduct(selected);setCustomColor(selectedColor||selected.color);setCustomOpen(true);setSelected(null)}}>Request a custom quote ↗</button></p>
          </div>
        </div>
      </div>
    )}

    {cartOpen && <div className="overlay" onClick={() => setCartOpen(false)}><aside className="cart-drawer" onClick={e => e.stopPropagation()}><div className="drawer-head"><h2>YOUR BAG <span>({cartCount})</span></h2><button className="close-btn" onClick={() => setCartOpen(false)}><X/></button></div>{cart.length === 0 ? <div className="empty-cart"><ShoppingBag size={32}/><h3>Your bag is waiting.</h3><p>Find something that feels like you.</p><button className="button button-dark" onClick={() => setCartOpen(false)}>KEEP SHOPPING</button></div> : <><div className="cart-items">{cart.map(item=><div className="cart-item" key={item.key}><img src={item.image} alt={item.name} onError={handleProductImageError(item)}/><div><h3>{item.name}</h3><p>{item.color} · {item.size}</p>{item.personalization && <small className="cart-personalization">Custom: {item.personalization.text || 'Artwork'} · {item.personalization.placement}{item.personalization.artworkName ? ' · '+item.personalization.artworkName : ''}</small>}<strong>{money(item.price,currency)}</strong><div className="qty"><button onClick={()=>changeQty(item.key,-1)}>−</button><span>{item.qty}</span><button onClick={()=>changeQty(item.key,1)}>+</button></div></div></div>)}</div><div className="cart-total"><span>SUBTOTAL</span><strong>{money(cartTotal,currency)}</strong><small>Shipping and taxes are calculated at checkout.</small><button className="button button-dark full" onClick={()=>{setCheckoutOpen(true);setCheckoutComplete(null)}}>CONTINUE TO CHECKOUT <ArrowUpRight size={16}/></button></div></>}</aside></div>}

    {adminOpen && <div className="overlay admin-overlay" onClick={()=>setAdminOpen(false)}><AdminDashboard onClose={()=>setAdminOpen(false)}/></div>}
    {checkoutOpen && <div className="overlay" onClick={()=>setCheckoutOpen(false)}><section className="modal checkout-modal" onClick={e=>e.stopPropagation()}><button className="close-btn" onClick={()=>setCheckoutOpen(false)}><X/></button><p className="eyebrow">CHECKOUT / STAN CREATIVES</p><h2>Almost<br/><em>yours.</em></h2><form className="checkout-form" onSubmit={submitCheckout}><div className="checkout-fields"><p className="eyebrow">CONTACT DETAILS</p><label>FULL NAME<input required value={checkoutForm.name} onChange={e=>setCheckoutForm({...checkoutForm,name:e.target.value})}/></label><label>EMAIL<input required type="email" value={checkoutForm.email} onChange={e=>setCheckoutForm({...checkoutForm,email:e.target.value})}/></label><label>PHONE / M-PESA NUMBER<input required type="tel" value={checkoutForm.phone} onChange={e=>setCheckoutForm({...checkoutForm,phone:e.target.value})}/></label><p className="eyebrow">DELIVERY ADDRESS</p><label>STREET / BUILDING / AREA<input required value={checkoutForm.address} onChange={e=>setCheckoutForm({...checkoutForm,address:e.target.value})}/></label><label>CITY / TOWN<input required value={checkoutForm.city} onChange={e=>setCheckoutForm({...checkoutForm,city:e.target.value})}/></label><label>DELIVERY NOTES<textarea rows="2" value={checkoutForm.notes} onChange={e=>setCheckoutForm({...checkoutForm,notes:e.target.value})}/></label><p className="eyebrow">PAYMENT METHOD</p><div className="checkout-payment-options"><label className="selected"><input type="radio" name="payment" checked readOnly/><span><strong>M-Pesa Till / Paybill</strong><small>Manual payment — details supplied by Stan Creatives</small></span></label></div><p className="checkout-note">After placing your order, Stan Creatives will share the correct M-Pesa Till or Paybill details. Your order will be confirmed after the payment is checked manually.</p><button className="button button-dark full" type="submit">PLACE ORDER <ArrowUpRight size={16}/></button></div><div className="checkout-summary"><p className="eyebrow">YOUR ORDER</p>{cart.map(item=><div className="checkout-summary-item" key={item.key}><img src={item.image} alt={item.name} onError={handleProductImageError(item)}/><div><strong>{item.name}</strong><small>{item.color} · {item.size} · Qty {item.qty}</small></div><span>{money(item.price*item.qty,currency)}</span></div>)}<div className="checkout-summary-total"><span>SUBTOTAL</span><strong>{money(cartTotal,currency)}</strong></div><small>Delivery cost will be confirmed before payment.</small></div></form></section></div>}
    {checkoutComplete && <div className="overlay" onClick={()=>setCheckoutComplete(null)}><section className="modal checkout-confirmation" onClick={e=>e.stopPropagation()}><button className="close-btn" onClick={()=>setCheckoutComplete(null)}><X/></button><div className="success-icon"><Check size={26}/></div><p className="eyebrow">ORDER RECEIVED</p><h2>Thank you,<br/><em>{checkoutComplete.customer.name.split(' ')[0]}.</em></h2><p>Your order <strong>{checkoutComplete.id}</strong> has been received. Stan Creatives will contact you with the M-Pesa Till or Paybill details and verify your payment manually before confirming production.</p><div className="confirmation-total"><span>TOTAL</span><strong>{money(checkoutComplete.subtotal,checkoutComplete.currency)}</strong></div><button className="button button-dark full" onClick={()=>{setCheckoutComplete(null);setCart([])}}>DONE</button></section></div>}
    {customOpen && <div className="overlay" onClick={() => setCustomOpen(false)}><div className="modal custom-modal customizer-modal" onClick={e => e.stopPropagation()}><button className="close-btn" onClick={() => setCustomOpen(false)}><X/></button>{customSubmitted ? <div className="custom-success"><div className="success-icon"><Check size={26}/></div><p className="eyebrow">REQUEST PREVIEW COMPLETE</p><h2>We have your<br/><em>idea in mind.</em></h2><p>Your custom design request has been sent to Stan Creatives. Our team will review the details and contact you with the next steps.</p><button className="button button-dark" onClick={()=>{setCustomSubmitted(false);setCustomOpen(false)}}>DONE</button></div> : <><p className="eyebrow">STAN CREATIVES / CUSTOM STUDIO</p><h2>Make it<br/><em>your own.</em></h2><p className="form-intro">Build a quick preview of your custom piece. Choose a product, colour, size and design details.</p><div className="customizer-layout"><div className="custom-preview mockup-preview">
              <svg className="garment-mockup" viewBox="0 0 400 500" role="img" aria-label={customProduct.name+' mockup in '+customColor}>
                {customProduct.type==='Accessories' ? <g><path d="M110 112 L80 140 L54 192 L88 214 L112 188 L112 408 L288 408 L288 188 L312 214 L346 192 L320 140 L290 112" fill={customColor} stroke="rgba(30,30,30,.32)" strokeWidth="4"/><path d="M128 120 V76 Q128 28 200 28 Q272 28 272 76 V120" fill="none" stroke={customColor} strokeWidth="24"/><path d="M128 120 V76 Q128 28 200 28 Q272 28 272 76 V120" fill="none" stroke="rgba(30,30,30,.35)" strokeWidth="4"/></g> : customProduct.type==='Hoodies' ? <g><path d="M136 95 Q100 100 72 126 L36 198 L84 232 L116 195 L116 440 L284 440 L284 195 L316 232 L364 198 L328 126 Q300 100 264 95 L240 110 Q200 150 160 110 Z" fill={customColor} stroke="rgba(20,20,20,.36)" strokeWidth="4"/><path d="M160 110 Q200 168 240 110 L228 78 Q200 55 172 78 Z" fill={customColor} stroke="rgba(20,20,20,.3)" strokeWidth="3"/><path d="M187 155 V205 M213 155 V205" stroke="rgba(20,20,20,.4)" strokeWidth="4"/></g> : <g><path d="M136 92 L96 115 L50 190 L90 222 L120 185 L120 440 L280 440 L280 185 L310 222 L350 190 L304 115 L264 92 Q250 145 200 145 Q150 145 136 92 Z" fill={customColor} stroke="rgba(20,20,20,.35)" strokeWidth="4"/><path d="M156 100 Q200 150 244 100" fill="none" stroke="rgba(20,20,20,.35)" strokeWidth="4"/><path d="M196 146 V205" stroke="rgba(20,20,20,.3)" strokeWidth="3"/></g>}
                {showPrintGuides && <g className="mockup-guides"><path d="M120 170 H280 M200 145 V390" stroke="rgba(40,100,180,.22)" strokeDasharray="5 6"/><rect x="120" y="170" width="160" height="220" fill="none" stroke="rgba(40,100,180,.35)" strokeDasharray="5 5"/><text x="122" y="164">PRINT AREA GUIDE</text></g>}
                <foreignObject x="0" y="0" width="400" height="500"><div xmlns="http://www.w3.org/1999/xhtml" className={'mockup-design placement-'+customPlacement.toLowerCase().replace(/[^a-z]+/g,'-')} style={{left:((customPlacement==='Left chest'?70:50)+customOffsetX/40*100)+'%',top:(customPlacement==='Left chest'?30:customPlacement==='Full front'?48:customPlacement==='Back'?46:43)+customOffsetY/40*100+'%',width:(customPlacement==='Left chest'?20:customPlacement==='Full front'?75:customPrintWidth/40*100)+'%',color:customTextColor}}>{customText && <span>{customText}</span>}{customArtworkPreview && <img src={customArtworkPreview} alt="Uploaded artwork preview"/>}</div></foreignObject>
              </svg>
              <span className="preview-label">{customPlacement.toUpperCase()} · PRINT WIDTH {customPlacement==='Left chest'?'8':customPlacement==='Full front'?'30':customPrintWidth} CM · MOCKUP PREVIEW</span>
            </div><form onSubmit={async e=>{e.preventDefault();try{let artwork_path=null;if(customFile){const safeName=customFile.name.replace(/[^a-zA-Z0-9._-]/g,'_');const path=Date.now()+'-'+safeName;const {error:uploadError}=await supabase.storage.from('stan-custom-artwork').upload(path,customFile,{contentType:customFile.type,upsert:false});if(uploadError)throw uploadError;artwork_path=path;}const {data,error}=await supabase.rpc('submit_guest_design',{payload:{customer_name:customQuoteName,email:customQuoteEmail,phone:customQuotePhone,product_name:customProduct.name,colour:customColor,size:customSize,design_text:customText,placement:customPlacement,print_width_cm:customPrintWidth,offset_x_cm:customOffsetX,offset_y_cm:customOffsetY,artwork_path}});if(error)throw error;setCustomSubmitted(true);}catch(err){alert(err.message||'Could not submit your request.')}}}><label>PRODUCT<select value={customProduct.id} onChange={e=>{const next=products.find(p=>p.id===Number(e.target.value));setCustomProduct(next);setCustomColor(next.colors[0]);}}>{products.map(p=><option value={p.id} key={p.id}>{p.name}</option>)}</select></label><label>COLOUR</label><div className="swatches custom-swatches">{customProduct.colors.map(color=><button type="button" key={color} style={{background:color}} className={customColor===color?'chosen':''} onClick={()=>setCustomColor(color)} aria-label={'Select '+color}/>)}</div><label>SIZE</label><div className="size-options">{['S','M','L','XL','XXL'].map(size=><button type="button" key={size} className={'size-option '+(customSize===size?'chosen':'')} onClick={()=>setCustomSize(size)}>{size}</button>)}</div><label>DESIGN TEXT<input value={customText} maxLength={24} onChange={e=>setCustomText(e.target.value)} placeholder="Type a short phrase"/></label><label>TEXT COLOUR<select value={customTextColor} onChange={e=>setCustomTextColor(e.target.value)}><option value="#111111">Black</option><option value="#ffffff">White</option><option value="#c83d2c">Red</option><option value="#2c569a">Blue</option><option value="#6d756b">Sage</option></select></label><label>PRINT PLACEMENT<select value={customPlacement} onChange={e=>{setCustomPlacement(e.target.value);setCustomOffsetX(0);setCustomOffsetY(0);}}><option>Front</option><option>Back</option><option>Left chest</option><option>Full front</option></select></label>
              <div className="print-measure-controls"><p className="eyebrow">PRINT SIZE & POSITION (CM)</p><label>PRINT WIDTH <span>{customPlacement==='Left chest'?8:customPlacement==='Full front'?30:customPrintWidth} cm</span><input type="range" min="8" max="30" step="1" value={customPlacement==='Left chest'?8:customPlacement==='Full front'?30:customPrintWidth} disabled={customPlacement==='Left chest'||customPlacement==='Full front'} onChange={e=>setCustomPrintWidth(Number(e.target.value))}/></label><label>HORIZONTAL <span>{customOffsetX} cm</span><input type="range" min="-10" max="10" value={customOffsetX} onChange={e=>setCustomOffsetX(Number(e.target.value))}/></label><label>VERTICAL <span>{customOffsetY} cm</span><input type="range" min="-10" max="10" value={customOffsetY} onChange={e=>setCustomOffsetY(Number(e.target.value))}/></label><button type="button" className="guide-toggle" onClick={()=>setShowPrintGuides(!showPrintGuides)}>{showPrintGuides?'HIDE':'SHOW'} PRINT AREA GUIDE</button><small>Measurements are estimated from the mockup. Final production placement will be confirmed before printing.</small></div><label>ARTWORK (OPTIONAL)<div className="upload-box"><Upload size={19}/><span>{customFile ? customFile.name : 'UPLOAD YOUR ARTWORK'}</span><small>PNG, JPG or SVG for live preview · PDF can be included with quote</small><input type="file" accept=".png,.jpg,.jpeg,.svg,.pdf" onChange={e=>{const f=e.target.files?.[0]||null;setCustomFile(f);if(f && /image\/(png|jpeg|svg\+xml)/.test(f.type)){const reader=new FileReader();reader.onload=()=>setCustomArtworkPreview(String(reader.result||''));reader.readAsDataURL(f)}else setCustomArtworkPreview('')}}/></div>{customFile && <button type="button" className="clear-artwork" onClick={()=>{setCustomFile(null);setCustomArtworkPreview('')}}>REMOVE ARTWORK ×</button>}</label><div className="quote-contact-fields"><p className="eyebrow">QUOTE CONTACT DETAILS</p><label>YOUR NAME<input required value={customQuoteName} onChange={e=>setCustomQuoteName(e.target.value)} placeholder="Name"/></label><label>EMAIL<input required type="email" value={customQuoteEmail} onChange={e=>setCustomQuoteEmail(e.target.value)} placeholder="Email address"/></label><label>PHONE / WHATSAPP<input value={customQuotePhone} onChange={e=>setCustomQuotePhone(e.target.value)} placeholder="Optional"/></label></div><button className="button button-dark full">REQUEST CUSTOM QUOTE <ArrowUpRight size={16}/></button></form></div></>}</div></div>}
    <button className='admin-launch' onClick={()=>setAdminOpen(true)}>ADMIN LOGIN</button>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
