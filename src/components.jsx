import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Search, UserRound, ShoppingBag, Menu, X, Heart, ArrowUpRight, Instagram, Facebook, Youtube, ChevronDown } from 'lucide-react'
import { products, money } from './data'
import { useStore } from './store'

export function Header() {
  const [open,setOpen] = useState(false)
  const {cartCount} = useStore()
  const nav = [['Shop','/shop'],['Collections','/collections'],['Workshops','/workshops'],['Our Story','/about'],['Contact','/contact']]
  return <>
    <div className="announcement">A little joy, delivered with love · Free shipping on orders above ₹1,999</div>
    <header className="header">
      <button className="icon-btn mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
      <Link to="/" className="logo">Bhavya Studio<span>✳</span><small>GIFTS MADE TO MEAN MORE</small></Link>
      <nav className={open?'nav open':'nav'}>
        {nav.map(([n,p])=><NavLink key={p} to={p} onClick={()=>setOpen(false)}>{n}{n==='Shop'||n==='Collections'?<ChevronDown size={12}/>:null}</NavLink>)}
        <Link to="/mystery-box" className="nav-highlight" onClick={()=>setOpen(false)}>Mystery Box <ArrowUpRight size={13}/></Link>
      </nav>
      <div className="header-actions">
        <Link className="icon-btn" to="/shop" aria-label="Search"><Search/></Link>
        <Link className="icon-btn desktop-account" to="/account" aria-label="Account"><UserRound/></Link>
        <Link className="icon-btn bag-link" to="/cart" aria-label="Cart"><ShoppingBag/>{cartCount>0&&<b>{cartCount}</b>}</Link>
      </div>
    </header>
  </>
}

export function Footer() {
  return <footer className="footer">
    <div className="footer-top">
      <div><Link to="/" className="logo footer-logo">Bhavya Studio<span>✳</span></Link><p>Thoughtful things. Meaningful moments.<br/>Handmade with a whole lot of heart.</p><div className="socials"><a href="#instagram"><Instagram/></a><a href="#facebook"><Facebook/></a><a href="#youtube"><Youtube/></a></div></div>
      <div><h4>Explore</h4><Link to="/shop">Shop all</Link><Link to="/collections">Collections</Link><Link to="/flower-preservation">Flower preservation</Link><Link to="/workshops">Workshops</Link></div>
      <div><h4>Help & info</h4><Link to="/about">Our story</Link><Link to="/contact">Contact us</Link><Link to="/faq">FAQs</Link><Link to="/shipping">Shipping & returns</Link></div>
      <div><h4>Stay in the loop</h4><p>Fresh ideas, thoughtful gifts and little surprises.</p><form className="newsletter" onSubmit={e=>{e.preventDefault();alert('Thank you for subscribing!')}}><input type="email" required placeholder="Your email address"/><button>Join us</button></form></div>
    </div>
    <div className="footer-bottom"><span>© 2026 Bhavya Studio. All rights reserved.</span><span>Made with ♡ for meaningful moments</span><span><Link to="/privacy">Privacy</Link> · <Link to="/terms">Terms</Link></span></div>
  </footer>
}

export function PageHero({eyebrow,title,description,image,align='left'}) {
  return <section className={`page-hero ${align}`} style={{backgroundImage:image?`linear-gradient(90deg,rgba(42,12,27,.68),rgba(42,12,27,.08)),url(${image})`:undefined}}>
    <div className="page-hero-copy"><span className="eyebrow light">{eyebrow}</span><h1>{title}</h1><p>{description}</p></div>
  </section>
}

export function ProductCard({product}) {
  const {addToCart,wishlist,toggleWish} = useStore()
  return <article className="product-card">
    <div className="product-image"><Link to={`/product/${product.id}`}><img src={product.image} alt={product.name}/></Link>{product.tag&&<span className="product-tag">{product.tag}</span>}<button className={`wish-btn ${wishlist.includes(product.id)?'active':''}`} onClick={()=>toggleWish(product.id)} aria-label="Add to wishlist"><Heart size={17} fill={wishlist.includes(product.id)?'currentColor':'none'}/></button><button className="quick-add" onClick={()=>addToCart(product)}>Quick add <span>+</span></button></div>
    <div className="product-info"><div><Link to={`/product/${product.id}`} className="product-name">{product.name}</Link><small>{product.category}</small></div><div className="price">{money(product.price)} <del>{money(product.oldPrice)}</del></div></div>
  </article>
}

export function ProductGrid({items=products}) {
  return <div className="product-grid">{items.map(p=><ProductCard key={p.id} product={p}/>)}</div>
}

export function SectionHeading({eyebrow,title,link,href='/shop',center=true}) {
  return <div className={`section-heading ${center?'center':''}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{link&&<Link to={href} className="text-link">{link} <ArrowUpRight size={15}/></Link>}</div>
}
