
import React, { useState, useEffect, useRef } from 'react';
import { Logo } from './components/Logo';
import { Dashboard } from './components/Dashboard';
import { Category, Resource, ResourceLinks } from './types';
import { RESOURCES, getIcon } from './constants';
import { 
  ExternalLink, Github, Twitter, Mail, Zap, Wrench, Briefcase, Plus, Users, 
  ChevronDown, ShoppingCart, Play, BookOpen, GraduationCap, Shield, Smartphone, 
  Store, MapPin, CreditCard, ShoppingBag, Globe, Youtube, Instagram, Music, Send, 
  ChevronUp, QrCode, Disc, AlertTriangle 
} from 'lucide-react';
import { DonationModal } from './components/DonationModal';

const SocialLink: React.FC<{ type: keyof ResourceLinks, url: string }> = ({ type, url }) => {
  if (!url || url.includes('LINK_')) return null; 

  let icon = <ExternalLink className="w-4 h-4" />;
  let label = 'Website';
  let colorClass = "hover:bg-slate-100 text-slate-700";

  switch (type) {
    case 'youtube':
      icon = <Youtube className="w-4 h-4" />;
      label = 'YouTube';
      colorClass = "hover:bg-red-50 text-red-600 border-red-100";
      break;
    case 'twitter':
      icon = <Twitter className="w-4 h-4" />;
      label = 'Twitter / X';
      colorClass = "hover:bg-slate-900 hover:text-white text-slate-800 border-slate-200";
      break;
    case 'instagram':
      icon = <Instagram className="w-4 h-4" />;
      label = 'Instagram';
      colorClass = "hover:bg-pink-50 text-pink-600 border-pink-100";
      break;
    case 'spotify':
      icon = <Music className="w-4 h-4" />;
      label = 'Spotify';
      colorClass = "hover:bg-green-50 text-green-600 border-green-100";
      break;
    case 'telegram':
      icon = <Send className="w-4 h-4" />;
      label = 'Telegram';
      colorClass = "hover:bg-sky-50 text-sky-600 border-sky-100";
      break;
    case 'discord':
      icon = <Disc className="w-4 h-4" />;
      label = 'Discord';
      colorClass = "hover:bg-indigo-50 text-indigo-600 border-indigo-100";
      break;
    case 'course':
      icon = <GraduationCap className="w-4 h-4" />;
      label = 'Curso';
      colorClass = "hover:bg-orange-50 text-orange-600 border-orange-100";
      break;
    case 'amazon':
      icon = <ShoppingCart className="w-4 h-4" />;
      label = 'Comprar';
      colorClass = "bg-slate-900 text-white hover:bg-orange-500 border-transparent";
      break;
    default:
      icon = <Globe className="w-4 h-4" />;
      label = 'Site';
      break;
  }

  return (
    <a 
      href={url} 
      target="_blank" 
      rel="noopener noreferrer"
      className={`flex items-center justify-center gap-2 px-3 py-2 rounded-lg border border-gray-200 transition-all duration-200 text-sm font-medium ${colorClass}`}
    >
      {icon}
      <span>{label}</span>
    </a>
  );
};

const ExpandableCard: React.FC<{ resource: Resource }> = ({ resource }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Smart Image Logic
  const getSmartImageUrl = () => {
    if (resource.imageUrl && !resource.imageUrl.includes('COLAR_IMAGEM') && !resource.imageUrl.includes('[')) {
      return resource.imageUrl;
    }

    if (resource.links?.twitter) {
      const handle = resource.links.twitter.split('twitter.com/')[1] || resource.links.twitter.split('x.com/')[1];
      if (handle) {
         const cleanHandle = handle.split(/[/?]/)[0];
         return `https://unavatar.io/twitter/${cleanHandle}`;
      }
    }

    if (resource.links?.website) {
      try {
        const domain = new URL(resource.links.website).hostname;
        return `https://unavatar.io/${domain}`;
      } catch (e) { /* invalid url */ }
    }
    
    if (resource.links?.youtube) {
       const parts = resource.links.youtube.split('@');
       if (parts.length > 1) {
          return `https://unavatar.io/youtube/${parts[1]}`;
       }
    }

    return null;
  };

  const smartImage = getSmartImageUrl();
  const showImage = smartImage && !imgError;

  return (
    <div className={`bg-white rounded-xl border shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden h-full group hover:scale-[1.02] ${resource.highlight ? 'border-orange-300 ring-1 ring-orange-100' : 'border-gray-200 hover:border-orange-300'}`}>
      <div className="p-5 flex items-start gap-4 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex-shrink-0">
          {showImage ? (
            <img 
              src={smartImage} 
              alt={resource.name} 
              className="w-14 h-14 rounded-lg object-cover border border-gray-100 bg-white" 
              onError={() => setImgError(true)}
              loading="lazy"
            />
          ) : (
            <div className="w-14 h-14 rounded-lg bg-slate-50 text-slate-600 flex items-center justify-center border border-gray-100 group-hover:border-bitcoin-orange/20 transition-colors">
              {getIcon(resource.iconType)}
            </div>
          )}
        </div>
        <div className="flex-grow min-w-0">
          <div className="flex justify-between items-start">
            <h3 className="text-lg font-bold text-slate-800 truncate pr-2 group-hover:text-bitcoin-orange transition-colors">{resource.name}</h3>
            {resource.typeTag && (
              <span className="flex-shrink-0 text-[10px] font-bold uppercase tracking-wider bg-gray-100 text-gray-500 px-2 py-1 rounded-full group-hover:bg-orange-50 group-hover:text-bitcoin-orange transition-colors">
                {resource.typeTag}
              </span>
            )}
          </div>
          <p className={`text-sm text-gray-600 mt-1 leading-snug ${!isExpanded ? 'line-clamp-2' : ''}`}>
            {resource.description}
          </p>
        </div>
      </div>
      <div className="mt-auto">
         <div className={`px-5 pb-3 flex justify-center ${isExpanded ? 'border-t border-gray-100 pt-3' : ''}`}>
          <button 
            onClick={(e) => { e.stopPropagation(); setIsExpanded(!isExpanded); }}
            className="flex items-center gap-1 text-xs font-bold text-slate-400 hover:text-bitcoin-orange transition-colors uppercase tracking-wider"
          >
            {isExpanded ? ( <>Menos <ChevronUp className="w-3 h-3" /></> ) : ( <>Ver Links <ChevronDown className="w-3 h-3" /></> )}
          </button>
        </div>
        {isExpanded && (
          <div className="bg-gray-50 p-5 border-t border-gray-100 animate-in slide-in-from-top-2 duration-200">
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(resource.links).map(([key, url]) => (
                url && <SocialLink key={key} type={key as keyof ResourceLinks} url={url as string} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>(Category.APRENDER);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDonationModalOpen, setIsDonationModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'donation' | 'contact'>('donation');
  const [donationModalTitle, setDonationModalTitle] = useState("Value for Value");
  const [donationModalMessage, setDonationModalMessage] = useState("Se este conteúdo gerou valor para você, considere retribuir valor.");

  const contentRef = useRef<HTMLDivElement>(null);

  // 10-Click Easter Egg logic
  useEffect(() => {
    let clickCount = 0;
    const handleClick = () => {
      clickCount++;
      if (clickCount === 10) {
        setModalMode('donation');
        setDonationModalTitle("Está gostando do site até aqui?");
        setDonationModalMessage("Considere fazer uma doação.");
        setIsDonationModalOpen(true);
      }
    };
    window.addEventListener('click', handleClick);
    return () => window.removeEventListener('click', handleClick);
  }, []);

  useEffect(() => {
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
  }, []);

  const scrollToContent = () => {
    if (contentRef.current) {
      const headerOffset = 90;
      const elementPosition = contentRef.current.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const openDonationModal = () => {
    setModalMode('donation');
    setDonationModalTitle(""); // Use default
    setDonationModalMessage(""); // Use default
    setIsDonationModalOpen(true);
  };

  const openContactModal = () => {
    setModalMode('contact');
    setDonationModalTitle(""); // Use default "Fale Conosco"
    setDonationModalMessage(""); // Use default contact msg
    setIsDonationModalOpen(true);
  };

  const mainMenuCategories = [
    Category.APRENDER,
    Category.COMPRAR,
    Category.GUARDAR,
    Category.GASTAR,
    Category.REUNIR
  ];

  const dropdownItems = [
    { label: 'Receber', category: Category.RECEBER, icon: QrCode },
    { label: 'Ferramentas', category: Category.FERRAMENTAS, icon: Wrench },
    { label: 'Outros', category: Category.OUTROS, icon: Briefcase } 
  ];

  const handleCategoryClick = (category: Category) => {
    setActiveCategory(category);
    setIsDropdownOpen(false);
    scrollToContent();
  };

  const handleDropdownItemClick = (category: Category) => {
    setActiveCategory(category);
    setIsDropdownOpen(false);
    scrollToContent();
  };

  const VerticalSection = ({ title, icon: Icon, data, colorClass, emptyMessage, description }: any) => {
    if (data.length === 0 && !emptyMessage) return null;
    return (
      <div className="mb-16 last:mb-0 scroll-mt-32 animate-in fade-in slide-in-from-bottom-4 duration-500" id={title.toLowerCase().replace(/\s/g, '-')}>
        <div className="flex flex-col mb-6 border-b border-gray-200 pb-3 sticky top-20 bg-gray-50/95 backdrop-blur-sm z-30">
           <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${colorClass} shadow-sm`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight">{title}</h3>
              <span className="text-sm font-normal text-gray-500 bg-gray-100 px-3 py-1 rounded-full ml-auto border border-gray-200">
                {data.length}
              </span>
           </div>
           {description && (
             <div className="mt-3 text-sm text-gray-600 bg-red-50 border-l-4 border-red-500 p-3 rounded-r flex gap-3 items-start shadow-sm">
                <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="leading-relaxed">{description}</p>
             </div>
           )}
        </div>
        {data.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.map((r: Resource) => (
              <ExpandableCard key={`${title}-${r.id}`} resource={r} />
            ))}
          </div>
        ) : (
          <div className="w-full py-8 bg-gray-50 rounded-xl border border-dashed border-gray-300 flex flex-col items-center justify-center text-gray-500">
            <p>{emptyMessage || "Nenhum item encontrado."}</p>
          </div>
        )}
      </div>
    );
  };

  const renderContent = () => {
    if (activeCategory === Category.APRENDER) {
      const mediaResources = RESOURCES.filter(r => r.category === Category.APRENDER && r.displayCategories?.includes('Mídia'));
      const podcastResources = RESOURCES.filter(r => r.category === Category.APRENDER && r.displayCategories?.includes('Podcasts'));
      const bookResources = RESOURCES.filter(r => r.category === Category.APRENDER && r.displayCategories?.includes('Leitura'));
      const courseResources = RESOURCES.filter(r => r.category === Category.APRENDER && r.displayCategories?.includes('Cursos'));
      const peopleResources = RESOURCES.filter(r => r.category === Category.APRENDER && r.displayCategories?.includes('Pessoas'));

      return (
        <div className="flex flex-col">
          <VerticalSection title="Mídia & Canais" icon={Play} data={mediaResources} colorClass="bg-blue-100 text-blue-600" />
          <VerticalSection title="Podcasts" icon={Music} data={podcastResources} colorClass="bg-indigo-100 text-indigo-600" />
          <VerticalSection title="Biblioteca Bitcoiner" icon={BookOpen} data={bookResources} colorClass="bg-amber-100 text-amber-600" />
          <VerticalSection title="Cursos & Educação" icon={GraduationCap} data={courseResources} colorClass="bg-emerald-100 text-emerald-600" />
          <VerticalSection title="Pessoas que você também deve seguir" icon={Users} data={peopleResources} colorClass="bg-fuchsia-100 text-fuchsia-600" />
        </div>
      );
    }

    if (activeCategory === Category.COMPRAR) {
      const brokerResources = RESOURCES.filter(r => r.category === Category.COMPRAR && r.displayCategories?.includes('Corretoras'));
      const p2pResources = RESOURCES.filter(r => r.category === Category.COMPRAR && r.displayCategories?.includes('P2P'));
      const otherResources = RESOURCES.filter(r => r.category === Category.COMPRAR && r.displayCategories?.includes('Outras Formas'));

      return (
        <div className="flex flex-col">
          <VerticalSection title="Corretoras & Serviços" icon={Store} data={brokerResources} colorClass="bg-violet-100 text-violet-600" />
          <VerticalSection title="P2P & No-KYC" icon={Users} data={p2pResources} colorClass="bg-green-100 text-green-600" />
          <VerticalSection title="Outras Formas" icon={Zap} data={otherResources} colorClass="bg-orange-100 text-orange-600" />
        </div>
      );
    }

    if (activeCategory === Category.GUARDAR) {
      const coldResources = RESOURCES.filter(r => r.category === Category.GUARDAR && r.displayCategories?.includes('Cold Wallets'));
      const hotResources = RESOURCES.filter(r => r.category === Category.GUARDAR && r.displayCategories?.includes('Hot Wallets'));
      const otherToolResources = RESOURCES.filter(r => r.category === Category.GUARDAR && r.displayCategories?.includes('Outras Ferramentas de Autocustódia'));

      return (
        <div className="flex flex-col">
          <VerticalSection title="Cold Wallets (Armazenamento Frio)" icon={Shield} data={coldResources} colorClass="bg-indigo-100 text-indigo-600" />
          <VerticalSection title="Hot Wallets (Carteiras Quentes)" icon={Smartphone} data={hotResources} colorClass="bg-rose-100 text-rose-600" />
          <VerticalSection title="Outras Ferramentas de Autocustódia" icon={Wrench} data={otherToolResources} colorClass="bg-slate-100 text-slate-600" />
        </div>
      );
    }

    if (activeCategory === Category.GASTAR) {
      const placesResources = RESOURCES.filter(r => r.category === Category.GASTAR && r.displayCategories?.includes('Lugares'));
      const serviceResources = RESOURCES.filter(r => r.category === Category.GASTAR && r.displayCategories?.includes('Serviços'));
      const cardBitcoinOnly = RESOURCES.filter(r => r.category === Category.GASTAR && r.displayCategories?.includes('Cartão Bitcoin Only'));
      const cardNotBitcoinOnly = RESOURCES.filter(r => r.category === Category.GASTAR && r.displayCategories?.includes('Cartão Not Bitcoin Only'));

      return (
        <div className="flex flex-col">
          <VerticalSection title="Lugares & Economias Circulares" icon={MapPin} data={placesResources} colorClass="bg-teal-100 text-teal-600" />
          <VerticalSection title="Empresas & Serviços" icon={ShoppingBag} data={serviceResources} colorClass="bg-purple-100 text-purple-600" />
          
          <VerticalSection 
            title="Cartão Bitcoin Only" 
            icon={CreditCard} 
            data={cardBitcoinOnly} 
            colorClass="bg-orange-100 text-orange-600" 
          />
          
          <VerticalSection 
            title="Cartão Not Bitcoin Only" 
            icon={CreditCard} 
            data={cardNotBitcoinOnly} 
            colorClass="bg-red-100 text-red-600"
            description="Atenção: A maioria dos cartões nesta seção exige a custódia ou uso de outras criptomoedas para conversão e funcionamento. Mantenha-se Bitcoiner."
          />
        </div>
      );
    }

    if (activeCategory === Category.RECEBER) {
      const receiveResources = RESOURCES.filter(r => r.category === Category.RECEBER);
      return (
        <div className="flex flex-col">
          <VerticalSection title="Soluções de Recebimento" icon={QrCode} data={receiveResources} colorClass="bg-lime-100 text-lime-600" />
        </div>
      );
    }

    if (activeCategory === Category.REUNIR) {
       const definedLocals = RESOURCES.filter(r => r.category === Category.REUNIR && r.displayCategories?.includes('Locais Definidos'));
       const tbdLocals = RESOURCES.filter(r => r.category === Category.REUNIR && r.displayCategories?.includes('Locais a Definir & Online'));
       
       return (
         <div className="flex flex-col">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
                Reunir-se
              </h2>
              <p className="text-sm text-gray-500 mt-2 max-w-3xl leading-relaxed">
                Locais e iniciativas para encontrar outros bitcoiners, contribuir sendo um host dos eventos, educador, entre outras formas.
              </p>
              <div className="h-px bg-gray-200 mt-4"></div>
            </div>

            <VerticalSection title="Locais Definidos" icon={MapPin} data={definedLocals} colorClass="bg-sky-100 text-sky-600" />
            <VerticalSection title="Locais a Definir & Online" icon={Globe} data={tbdLocals} colorClass="bg-indigo-100 text-indigo-600" />
         </div>
       )
    }

    if (activeCategory === Category.OUTROS) {
      const vagasResources = RESOURCES.filter(r => r.category === Category.OUTROS && r.displayCategories?.includes('Vagas'));
      const internationalResources = RESOURCES.filter(r => r.category === Category.OUTROS && r.displayCategories?.includes('Iniciativas Internacionais'));

      return (
        <div className="flex flex-col">
          <VerticalSection title="Iniciativas Internacionais" icon={Globe} data={internationalResources} colorClass="bg-teal-100 text-teal-600" />
          <VerticalSection title="Vagas e Carreira" icon={Briefcase} data={vagasResources} colorClass="bg-amber-100 text-amber-600" />
        </div>
      );
    }

    const filteredResources = RESOURCES.filter(r => r.category === activeCategory);

    return (
      <div className="animate-in fade-in duration-300">
         <div className="flex flex-col mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-2">
              {activeCategory === Category.VAGAS ? 'Outros' : activeCategory}
              <span className="text-sm font-normal text-gray-500 bg-gray-200 px-2 py-0.5 rounded-full">
                {filteredResources.length}
              </span>
            </h2>
            <div className="h-px bg-gray-200 flex-grow ml-6 hidden sm:block"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => <ExpandableCard key={resource.id} resource={resource} />)}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans text-slate-900">
      {/* Header com comportamento Sticky */}
      <header className="bg-white shadow-sm sticky top-0 z-40 border-b border-gray-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col xl:flex-row items-center justify-between gap-6">
            {/* Logo Link para Home */}
            <div 
              onClick={() => { setActiveCategory(Category.APRENDER); window.scrollTo({ top: 0, behavior: 'smooth' }); }} 
              className="cursor-pointer hover:opacity-90 transition-opacity"
              title="Voltar para o início"
            >
                <Logo />
            </div>

            {/* Navegação */}
            <nav className="flex flex-wrap justify-center items-center gap-2">
              {mainMenuCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryClick(category)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ease-in-out shadow-sm hover:shadow-md border border-transparent
                    ${activeCategory === category 
                      ? 'bg-gradient-to-r from-slate-800 to-slate-900 text-white border-slate-700 scale-105' 
                      : 'bg-white text-slate-600 hover:text-bitcoin-orange border-gray-200 hover:border-orange-200'}
                  `}
                >
                  {category === Category.REUNIR ? 'Reunir-se' : category}
                </button>
              ))}
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className={`
                    px-4 py-2 rounded-full text-sm font-bold transition-all duration-200 ease-in-out flex items-center gap-1 shadow-sm hover:shadow-md border border-transparent
                    ${isDropdownOpen || [Category.FERRAMENTAS, Category.VAGAS, Category.RECEBER, Category.OUTROS].includes(activeCategory) 
                      ? 'bg-gradient-to-r from-slate-800 to-slate-900 text-white border-slate-700' 
                      : 'bg-white text-slate-600 hover:text-bitcoin-orange border-gray-200 hover:border-orange-200'}
                  `}
                >
                  <Plus className="w-4 h-4" />
                  Mais
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>
                {isDropdownOpen && (
                  <div className="absolute top-full right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-100 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 ring-1 ring-black/5">
                     {dropdownItems.map((item) => (
                       <button
                         key={item.label}
                         onClick={() => handleDropdownItemClick(item.category)}
                         className={`
                           w-full text-left px-4 py-3 text-sm font-medium flex items-center gap-3 transition-colors border-b border-gray-50 last:border-0
                           ${activeCategory === item.category ? 'bg-orange-50 text-bitcoin-orange' : 'text-slate-600 hover:bg-gray-50 hover:text-bitcoin-orange'}
                         `}
                       >
                         <div className={`p-1.5 rounded-lg ${activeCategory === item.category ? 'bg-white' : 'bg-slate-100 group-hover:bg-white'}`}>
                            <item.icon className="w-4 h-4" />
                         </div>
                         {item.label}
                       </button>
                     ))}
                  </div>
                )}
              </div>
            </nav>
          </div>
        </div>
      </header>
      
      {/* Hero Section with Radial Gradient */}
      <section className="relative overflow-hidden bg-slate-900 text-white py-16 md:py-24 text-center bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-800 via-slate-900 to-black">
         <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-20 h-20 border-t-2 border-l-2 border-bitcoin-orange rounded-tl-3xl"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 border-b-2 border-r-2 border-bitcoin-orange rounded-br-3xl"></div>
         </div>
        <div className="container mx-auto px-4 relative z-10 flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight drop-shadow-lg">
            A <span className="text-bitcoin-orange">curadoria</span> definitiva do universo Bitcoin
          </h1>
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            O seu <span className="text-slate-200 font-medium">repositório</span> de fontes confiáveis, ferramentas essenciais e as melhores comunidades.
            <br className="hidden md:block"/>
            Tudo filtrado. Tudo em um só lugar.
          </p>
          <button 
            onClick={openDonationModal} 
            className="group flex items-center gap-3 bg-gradient-to-r from-bitcoin-orange to-orange-600 hover:from-orange-500 hover:to-orange-700 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-orange-500/20 transition-all transform hover:-translate-y-1 hover:scale-105 active:scale-95"
          >
            <Zap className="w-5 h-5 fill-current" />
            Apoiar o Projeto
          </button>
        </div>
      </section>

      <Dashboard />

      <main ref={contentRef} className="flex-grow container mx-auto px-4 py-12 bg-gray-50/50">
        {renderContent()}
      </main>

      <footer className="bg-slate-900 text-slate-400 py-16 border-t border-slate-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
             {/* Column 1: Contribua */}
             <div className="flex flex-col items-start">
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm border-b border-slate-800 pb-2 w-full">Contribua</h4>
              <p className="text-sm text-slate-500 mb-6 max-w-xs leading-relaxed">
                Ajude a manter o servidor, a curadoria e o desenvolvimento ativos fazendo uma doação via Lightning Network.
              </p>
              <button onClick={openDonationModal} className="text-sm text-slate-900 font-bold bg-white hover:bg-bitcoin-orange hover:text-white px-6 py-3 rounded-lg transition-all flex items-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-0.5 w-full justify-center">
                <Zap className="w-4 h-4 fill-current" />
                Doar Satoshis
              </button>
            </div>

            {/* Column 2: Links Rápidos */}
             <div className="flex flex-col items-start">
              <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm border-b border-slate-800 pb-2 w-full">Links Rápidos</h4>
              <div className="flex flex-col gap-3 w-full">
                <button onClick={() => handleCategoryClick(Category.APRENDER)} className="text-sm text-slate-400 hover:text-bitcoin-orange transition-colors flex items-center gap-3 group"><BookOpen className="w-4 h-4 group-hover:text-bitcoin-orange" /> Aprender</button>
                <button onClick={() => handleCategoryClick(Category.COMPRAR)} className="text-sm text-slate-400 hover:text-bitcoin-orange transition-colors flex items-center gap-3 group"><ShoppingCart className="w-4 h-4 group-hover:text-bitcoin-orange" /> Comprar</button>
                <button onClick={() => handleCategoryClick(Category.REUNIR)} className="text-sm text-slate-400 hover:text-bitcoin-orange transition-colors flex items-center gap-3 group"><Users className="w-4 h-4 group-hover:text-bitcoin-orange" /> Comunidade</button>
              </div>
            </div>

            {/* Column 3: Mensagem de Suporte */}
            <div className="flex flex-col items-start">
               <h4 className="text-white font-bold mb-6 uppercase tracking-wider text-sm border-b border-slate-800 pb-2 w-full">Apoie o Projeto</h4>
               <p className="text-sm text-slate-500 leading-relaxed">
                 Considere clicar e conhecer as indicações destacadas (com borda laranja) para ajudar o site a se manter ativo e com curadoria de qualidade.
               </p>
            </div>

            {/* Column 4: Informações */}
            <div className="flex flex-col items-start">
              <span className="text-2xl font-bold text-white mb-4 tracking-tight">TSBit</span>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">
                Este site é um repositório educacional independente.<br/>
                <span className="text-bitcoin-orange font-bold">Bitcoin Only.</span><br/>
                Focado em soberania e descentralização.
              </p>
              <div className="flex gap-4">
                <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-bitcoin-orange hover:text-white transition-all hover:-translate-y-1"><Github className="w-5 h-5"/></a>
                <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-bitcoin-orange hover:text-white transition-all hover:-translate-y-1"><Twitter className="w-5 h-5"/></a>
                <button 
                  onClick={openContactModal}
                  className="p-2 bg-slate-800 rounded-full hover:bg-bitcoin-orange hover:text-white transition-all hover:-translate-y-1"
                  title="Entre em contato"
                >
                  <Mail className="w-5 h-5"/>
                </button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-600 flex flex-col md:flex-row justify-between items-center gap-4">
            <span>&copy; {new Date().getFullYear()} TSBit Project. All rights reserved.</span>
            <span className="flex items-center gap-2 uppercase tracking-widest font-bold text-[10px]"><Shield className="w-3 h-3" /> Verify, Don't Trust</span>
          </div>
        </div>
      </footer>
      
      {/* Modal Component reused for Donation and Contact */}
      <DonationModal 
        isOpen={isDonationModalOpen} 
        onClose={() => setIsDonationModalOpen(false)} 
        mode={modalMode}
        title={donationModalTitle} 
        message={donationModalMessage} 
      />
    </div>
  );
};

export default App;
