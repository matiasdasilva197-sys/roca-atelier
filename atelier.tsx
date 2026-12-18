'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Check, ChevronDown, Menu, Search, X } from 'lucide-react';
import { products, type Product } from '@/data/products';

const fadeUp = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0 } };

export default function Atelier() {
  const [active, setActive] = useState('Todos');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState<Product | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const filtered = useMemo(() => products.filter(p => (active === 'Todos' || p.kind === active) && `${p.name} ${p.code}`.toLowerCase().includes(query.toLowerCase())), [active, query]);

  return <main>
    <header className="header">
      <a className="wordmark" href="#top" aria-label="Roca Atelier início">ROCA<span>ATELIER</span></a>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#colecao" onClick={() => setMenuOpen(false)}>Coleção</a><a href="#materiais" onClick={() => setMenuOpen(false)}>Materiais</a><a href="#produtos" onClick={() => setMenuOpen(false)}>Produtos</a><a href="#sobre" onClick={() => setMenuOpen(false)}>Manifesto</a>
      </nav>
      <a className="header-cta" href="#produtos">Explorar produtos <ArrowUpRight size={15}/></a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X/> : <Menu/>}</button>
    </header>

    <section className="hero" id="top">
      <div className="hero-image" role="img" aria-label="Ambiente de banheiro com design contemporâneo da coleção Ona" />
      <div className="hero-shade" />
      <div className="hero-copy">
        <motion.p initial="hidden" animate="visible" variants={fadeUp} transition={{duration:.7}} className="eyebrow light">DESIGN • MATÉRIA • BEM-ESTAR</motion.p>
        <motion.h1 initial="hidden" animate="visible" variants={fadeUp} transition={{duration:.8, delay:.12}}>A beleza está<br/><em>no essencial.</em></motion.h1>
        <motion.p initial="hidden" animate="visible" variants={fadeUp} transition={{duration:.8, delay:.24}} className="hero-lede">Uma nova forma de olhar para os espaços que fazem parte de todos os dias.</motion.p>
        <motion.a initial="hidden" animate="visible" variants={fadeUp} transition={{duration:.8, delay:.36}} className="circle-link" href="#colecao"><span>Descubra<br/>a coleção</span><ArrowDown size={18}/></motion.a>
      </div>
      <div className="hero-index"><span>01</span><i/>DESIGN ATEMPORAL</div>
      <div className="hero-caption">COLEÇÃO ONA · ROCA</div>
    </section>

    <section className="intro section-pad" id="colecao">
      <div className="intro-kicker"><span className="dot"/> UMA EXPERIÊNCIA ROCA</div>
      <div className="intro-grid"><h2>Menos ruído.<br/><em>Mais presença.</em></h2><div className="intro-text"><p>A coleção Ona encontra equilíbrio entre formas orgânicas, linhas geométricas e a inspiração mediterrânea. Uma estética acolhedora, funcional e feita para atravessar o tempo.</p><a className="text-link" href="https://www.br.roca.com/colecoes/colecoes-loucas/ona" target="_blank" rel="noreferrer">Conheça a coleção na Roca <ArrowUpRight size={15}/></a></div></div>
      <div className="intro-rule"><span>01 / 03</span><span>FORMAS QUE ACOLHEM</span></div>
    </section>

    <section className="feature" id="materiais">
      <div className="feature-photo" />
      <div className="feature-copy"><p className="eyebrow">INOVAÇÃO EM CADA DETALHE</p><h2>A leveza de<br/><em>Fineceramic®.</em></h2><p>Um material que permite criar peças com contornos mais finos, mantendo resistência e precisão. A tecnologia amplia as possibilidades do design e transforma a experiência do ambiente.</p><div className="stats"><div><strong>40%</strong><span>menos espessura<br/>nas paredes</span></div><div><strong>30%</strong><span>mais resistência<br/>que cerâmica convencional</span></div></div><a className="text-link" href="https://www.br.roca.com/materiais/fineceramic" target="_blank" rel="noreferrer">Explore Fineceramic® <ArrowUpRight size={15}/></a></div>
    </section>

    <section className="products-section section-pad" id="produtos">
      <div className="products-heading"><div><p className="eyebrow">CURADORIA ROCA · ONA</p><h2>Design para<br/><em>o cotidiano.</em></h2></div><p>Explore uma seleção de produtos da coleção Ona com informações técnicas conferidas nas páginas oficiais da Roca Brasil.</p></div>
      <div className="catalog-tools"><div className="filters">{['Todos','Cuba de apoio','Lavatório'].map(item => <button key={item} className={active === item ? 'filter active' : 'filter'} onClick={() => setActive(item)}>{item}</button>)}</div><label className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar produto ou código"/><span>⌕</span></label></div>
      <div className="product-grid">
        {filtered.map((p, i) => <motion.article key={p.code} className="product-card" initial={{opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true, amount:.2}} transition={{duration:.55, delay:i*.07}}>
          <button className={`product-visual visual-${i % 4}`} onClick={() => setSelected(p)} aria-label={`Ver detalhes de ${p.name}`}><span className="visual-label">ROCA / ONA</span><div className={i % 4 === 1 ? 'ceramic ceramic-round' : i % 4 === 2 ? 'ceramic ceramic-wide' : i % 4 === 3 ? 'ceramic ceramic-slim' : 'ceramic'}><i/></div><span className="visual-open"><ArrowUpRight size={19}/></span><span className="visual-note">IMAGEM DE ESTUDO · NÃO É FOTO DO PRODUTO</span></button>
          <div className="product-meta"><span>{p.kind.toUpperCase()}</span><span>{p.code}</span></div><h3>{p.name}</h3><p className="product-dim">{p.dimensions}</p><button className="details-link" onClick={() => setSelected(p)}>Ver detalhes <ArrowRight size={15}/></button>
        </motion.article>)}
      </div>
      {filtered.length === 0 && <p className="empty">Nenhum produto encontrado. Tente outro termo.</p>}
      <p className="catalog-disclaimer">Nota de transparência: as visualizações geométricas acima são elementos gráficos do layout, não fotografias nem reproduções técnicas dos produtos. Alguns itens desta seleção aparecem como descontinuados nas páginas oficiais; confirme disponibilidade diretamente com a Roca.</p>
    </section>

    <section className="manifesto" id="sobre"><div className="manifesto-mark">R.</div><p className="eyebrow light">O NOSSO OLHAR</p><h2>O extraordinário<br/>vive <em>no essencial.</em></h2><p>Uma experiência digital dedicada ao design, à arquitetura e à escolha consciente de cada detalhe.</p><a href="https://www.br.roca.com/" target="_blank" rel="noreferrer" className="manifesto-link">Visite Roca Brasil <ArrowUpRight size={16}/></a></section>

    <footer className="footer"><a className="wordmark" href="#top">ROCA<span>ATELIER</span></a><span>CONCEITO DIGITAL INDEPENDENTE · 2026</span><a href="#top">Voltar ao topo ↑</a></footer>

    <AnimatePresence>{selected && <motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={() => setSelected(null)}><motion.div className="product-modal" initial={{y:32,opacity:0,scale:.98}} animate={{y:0,opacity:1,scale:1}} exit={{y:24,opacity:0}} transition={{duration:.28}} onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setSelected(null)} aria-label="Fechar"><X/></button><p className="eyebrow">ROCA · COLEÇÃO ONA</p><h2>{selected.name}</h2><p className="modal-code">CÓDIGO {selected.code}</p><div className="modal-specs"><div><span>Dimensões</span><strong>{selected.dimensions}</strong></div><div><span>Formato</span><strong>{selected.shape}</strong></div><div><span>Instalação</span><strong>{selected.installation}</strong></div><div><span>Capacidade</span><strong>{selected.liters}</strong></div></div><p className="status-note"><span><Check size={14}/></span>{selected.status}. Confirme estoque e versões disponíveis com a marca.</p><a className="modal-official" href={selected.url} target="_blank" rel="noreferrer">Abrir página oficial do produto <ArrowUpRight size={16}/></a></motion.div></motion.div>}</AnimatePresence>
  </main>;
}
