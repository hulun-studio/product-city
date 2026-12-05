import { lazy, Suspense, useEffect } from 'react'
import { Link, Navigate, NavLink, Route, Routes, useLocation } from 'react-router'
import { Icon } from '../components/Icons'
import { canRenderCity, CityPage, prefersQuick } from '../features/city/CityPage'
import { QuickPage } from '../features/portfolio/Portfolio'
import { CasePage } from '../features/portfolio/CasePage'
import { pageInfo } from '../content/site'

const AboutPage=lazy(()=>import('../features/portfolio/ProfilePage').then(module=>({default:module.ProfilePage})))

function Home() {
  return <Navigate replace to={!prefersQuick()&&canRenderCity()?'/city':'/work'} />
}

export function App() {
  const { pathname }=useLocation()
  useEffect(()=>{
    window.scrollTo(0,0)
    document.title=pageInfo(pathname).title
  },[pathname])
  return <>
    <a className="skip-link" href="#content" onClick={event=>{event.preventDefault(); const content=document.querySelector<HTMLElement>('main'); content?.setAttribute('tabindex','-1'); content?.focus()}}>跳至正文</a>
    <header className="site-header">
      <Link to="/" className="brand" aria-label="Product City 首页"><span className="brand-mark" aria-hidden="true"><Icon name="city" size={20}/></span><span>PRODUCT CITY<i>.</i></span></Link>
      <nav aria-label="浏览模式" className="mode-switch">
        <NavLink to="/city"><Icon name="city" size={16}/>城市探索</NavLink>
        <NavLink to="/work"><Icon name="list" size={17}/>快速作品集</NavLink>
      </nav>
      <Link className="header-about" to="/about">关于我 <Icon name="diagonal" size={14}/></Link>
    </header>
    <Routes>
      <Route path="/" element={<Home/>}/><Route path="/city" element={<CityPage/>}/><Route path="/work" element={<QuickPage/>}/><Route path="/work/:id" element={<CasePage/>}/><Route path="/about" element={<Suspense fallback={<main id="content" className="editorial case-loading"><h1>关于胡伦</h1></main>}><AboutPage/></Suspense>}/>
      <Route path="*" element={<main className="editorial page-message" id="content"><h1>找不到这个页面</h1><Link className="text-action" to="/work">返回快速作品集 <Icon name="back"/></Link></main>}/>
    </Routes>
  </>
}
