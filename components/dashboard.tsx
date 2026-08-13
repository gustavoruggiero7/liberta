 "use client";

import { useState } from "react";
import {
  Bell, BriefcaseBusiness, ChartNoAxesCombined, ChevronRight,
  CircleDollarSign, Clock3, Home, LogOut, Menu, TrendingUp, User
} from "lucide-react";
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis
} from "recharts";

const chartData = [
  {d:"1", v:8000},{d:"2", v:9800},{d:"3", v:9200},{d:"4", v:11800},
  {d:"5", v:14000},{d:"6", v:13300},{d:"7", v:17000},{d:"8", v:19500},
  {d:"9", v:22100},{d:"10", v:21400},{d:"11", v:25500},{d:"12", v:30581}
];

type Page = "início"|"investir"|"carteira"|"histórico"|"perfil";

const menu = [
  {id:"início" as Page, label:"Início", icon:Home},
  {id:"investir" as Page, label:"Investir", icon:ChartNoAxesCombined},
  {id:"carteira" as Page, label:"Carteira", icon:BriefcaseBusiness},
  {id:"histórico" as Page, label:"Histórico", icon:Clock3},
];

export function Dashboard() {
  const [page, setPage] = useState<Page>("início");
  const [mobileOpen, setMobileOpen] = useState(false);

  const go = (p:Page) => { setPage(p); setMobileOpen(false); };

  return <div className="min-h-screen">
    <button onClick={()=>setMobileOpen(!mobileOpen)} className="fixed left-4 top-4 z-30 rounded-xl border bg-white p-3 lg:hidden">
      <Menu size={20}/>
    </button>

    <aside className={`fixed inset-y-0 left-0 z-20 flex w-72 flex-col border-r border-slate-200 bg-white px-5 py-7 transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
      <div className="mb-12 px-3">
        <div className="text-3xl font-bold tracking-tight">Libertà</div>
        <div className="mt-1 text-sm text-slate-400">Educação financeira</div>
      </div>
      <nav className="space-y-2">
        {menu.map(item=>{
          const Icon=item.icon; const active=page===item.id;
          return <button key={item.id} onClick={()=>go(item.id)} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left transition ${active?"bg-teal-50 text-teal-700":"text-slate-500 hover:bg-slate-50"}`}>
            <Icon size={20}/><span className="font-medium">{item.label}</span>
          </button>
        })}
      </nav>
      <div className="mt-auto border-t pt-5">
        <button onClick={()=>go("perfil")} className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left ${page==="perfil"?"bg-teal-50 text-teal-700":"text-slate-500 hover:bg-slate-50"}`}><User size={20}/><span>Meu perfil</span></button>
        <button className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-500 hover:bg-red-50 hover:text-red-600"><LogOut size={20}/><span>Sair</span></button>
      </div>
    </aside>

    <main className="min-h-screen lg:ml-72">
      <header className="flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5 lg:px-10">
        <div className="pl-12 lg:pl-0"><div className="text-sm text-slate-400">Área do aluno</div><h1 className="text-xl font-semibold capitalize">{page}</h1></div>
        <div className="flex items-center gap-4"><button className="rounded-full p-2 text-slate-500 hover:bg-slate-100"><Bell size={20}/></button><div className="flex items-center gap-3"><div className="hidden text-right sm:block"><div className="font-medium">João Silva</div><div className="text-xs text-slate-400">Aluno</div></div><div className="grid h-10 w-10 place-items-center rounded-full bg-teal-100 text-teal-700"><User size={20}/></div></div></div>
      </header>

      <div className="mx-auto max-w-7xl p-6 lg:p-10">
        {page==="início" && <HomePage go={go}/>}
        {page==="investir" && <InvestPage/>}
        {page==="carteira" && <Placeholder icon={BriefcaseBusiness} title="Minha Carteira" text="Aqui aparecerão os investimentos adquiridos pelo aluno."/>}
        {page==="histórico" && <Placeholder icon={Clock3} title="Histórico" text="Compras, vendas e movimentações de saldo aparecerão aqui."/>}
        {page==="perfil" && <Placeholder icon={User} title="Meu Perfil" text="Dados do aluno e alteração de senha."/>}
      </div>
    </main>
  </div>
}

function HomePage({go}:{go:(p:Page)=>void}) {
  return <div className="space-y-8">
    <section>
      <p className="text-slate-500">Olá, João.</p>
      <h2 className="mt-1 text-3xl font-semibold tracking-tight">Seu patrimônio</h2>
    </section>

    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
      <div className="flex flex-col justify-between gap-2 sm:flex-row">
        <div><p className="text-sm font-medium uppercase tracking-wider text-slate-400">Patrimônio total</p><p className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">R$ 30.581,87</p></div>
        <div className="flex h-fit items-center gap-2 rounded-full bg-teal-50 px-4 py-2 text-sm font-medium text-teal-700"><TrendingUp size={17}/> Evolução do patrimônio</div>
      </div>
      <div className="mt-8 h-64 sm:h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{left:-20,right:10,top:5,bottom:0}}>
            <defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#16a085" stopOpacity={.28}/><stop offset="100%" stopColor="#16a085" stopOpacity={0}/></linearGradient></defs>
            <CartesianGrid vertical={false} stroke="#edf1f2"/>
            <XAxis dataKey="d" hide/><YAxis hide/>
            <Tooltip formatter={(v:number)=>[`R$ ${v.toLocaleString("pt-BR")}`, "Patrimônio"]} labelFormatter={()=>""}/>
            <Area type="monotone" dataKey="v" stroke="#16a085" strokeWidth={3} fill="url(#fill)"/>
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>

    <section className="grid gap-5 md:grid-cols-2">
      <button onClick={()=>go("carteira")} className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <div className="flex items-center justify-between"><div className="grid h-11 w-11 place-items-center rounded-xl bg-teal-50 text-teal-700"><BriefcaseBusiness size={21}/></div><ChevronRight className="text-slate-300"/></div>
        <p className="mt-7 text-sm text-slate-400">Minha carteira</p><p className="mt-1 text-3xl font-semibold">R$ 25.000,00</p>
      </button>
      <button onClick={()=>go("histórico")} className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
        <div className="flex items-center justify-between"><div className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><CircleDollarSign size={21}/></div><ChevronRight className="text-slate-300"/></div>
        <p className="mt-7 text-sm text-slate-400">Saldo disponível</p><p className="mt-1 text-3xl font-semibold">R$ 5.581,87</p>
      </button>
    </section>

    <section className="flex flex-col gap-5 rounded-3xl bg-[#10232d] p-7 text-white sm:flex-row sm:items-center sm:justify-between">
      <div><p className="text-sm text-slate-300">Pronto para continuar?</p><h3 className="mt-1 text-2xl font-semibold">Explore o mundo dos investimentos</h3></div>
      <button onClick={()=>go("investir")} className="rounded-xl bg-white px-6 py-3 font-semibold text-[#10232d]">Investir</button>
    </section>

    <section><div className="mb-4"><p className="text-sm font-medium uppercase tracking-wider text-slate-400">Começar a investir</p><h3 className="mt-1 text-2xl font-semibold">Escolha um caminho</h3></div><CategoryCards/></section>
  </div>
}

function CategoryCards() {
  return <div className="grid gap-5 md:grid-cols-2">
    <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"><div className="text-sm font-medium text-teal-700">01</div><h3 className="mt-8 text-3xl font-semibold">Renda Fixa</h3><p className="mt-3 max-w-md leading-7 text-slate-500">Investimentos com características mais previsíveis para começar a aprender.</p><button className="mt-8 flex items-center gap-2 font-semibold text-teal-700">Explorar <ChevronRight size={18}/></button></article>
    <article className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"><div className="text-sm font-medium text-teal-700">02</div><h3 className="mt-8 text-3xl font-semibold">Renda Variável</h3><p className="mt-3 max-w-md leading-7 text-slate-500">Investimentos cujo valor pode variar ao longo do tempo.</p><button className="mt-8 flex items-center gap-2 font-semibold text-teal-700">Explorar <ChevronRight size={18}/></button></article>
  </div>
}

function InvestPage() {
  return <div><div className="mb-8"><p className="text-slate-500">Explore as categorias</p><h2 className="mt-1 text-3xl font-semibold">Investir</h2></div><CategoryCards/></div>
}

function Placeholder({icon:Icon,title,text}:{icon:any,title:string,text:string}) {
  return <div className="grid min-h-[55vh] place-items-center rounded-3xl border border-dashed border-slate-300 bg-white p-8 text-center"><div><div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-teal-50 text-teal-700"><Icon size={28}/></div><h2 className="mt-5 text-2xl font-semibold">{title}</h2><p className="mt-2 max-w-md text-slate-500">{text}</p><p className="mt-8 text-sm text-slate-400">Estrutura pronta para a próxima etapa do MVP.</p></div></div>
}