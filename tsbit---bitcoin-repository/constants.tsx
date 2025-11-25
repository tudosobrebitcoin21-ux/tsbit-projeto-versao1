
import React from 'react';
import { Category, Resource } from './types';
import { Youtube, ShoppingCart, Shield, MapPin, Users, Mic, Monitor, Wrench, Briefcase, Book, Smartphone, CreditCard, QrCode, Disc, Calendar, Zap } from 'lucide-react';

// --- JSON DATA FOR APRENDER ---
const APRENDER_DATA = [
    {
        id: 'new-1',
        name: "Area Bitcoin",
        category: Category.APRENDER,
        displayCategories: ["Mídia", "Podcasts", "Cursos"],
        description: "Referência didática técnica e filosofia. Do zero à soberania.",
        links: {
            website: "https://areabitcoin.com.br/",
            youtube: "https://youtube.com/@AreaBitcoin",
            instagram: "https://instagram.com/area.bitcoin",
            course: "https://areabitcoin.com.br/cursos"
        },
        typeTag: "GRATUITO & PAGO",
        iconType: 'video' as const,
        imageUrl: "" 
    },
    {
        id: 'new-2',
        name: "Bitcoinheiros",
        category: Category.APRENDER,
        displayCategories: ["Mídia"],
        description: "Conteúdo raiz, sem filtro e maximalista. Ética bitcoiner e privacidade.",
        links: {
            website: "https://bitcoinheiros.com/",
            youtube: "https://youtube.com/@Bitcoinheiros",
            twitter: "https://x.com/Bitcoinheiros",
            instagram: "https://instagram.com/bitcoinheiros"
        },
        typeTag: "GRATUITO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-3',
        name: "Explica Bitcoin",
        category: Category.APRENDER,
        displayCategories: ["Mídia", "Podcasts"],
        description: "Estudando e traduzindo o #bitcoin",
        links: {
            youtube: "https://youtube.com/@explicabitcoin",
            instagram: "https://instagram.com/caioleta_",
            twitter: "https://x.com/BitcoinExplica",
            spotify: "https://open.spotify.com/show/7ahkWL5AW6TjOchvSwUZK7?si=39RlR0BTSru5zu-kN61uJg"
        },
        typeTag: "GRATUITO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-8',
        name: "João Trein",
        category: Category.APRENDER,
        displayCategories: ["Mídia"],
        description: "Conteúdo educativo sobre Bitcoin.",
        links: {
            youtube: "https://youtube.com/@joaotreinbtc"
        },
        typeTag: "GRATUITO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-12',
        name: "Better Money",
        category: Category.APRENDER,
        displayCategories: ["Mídia"],
        description: "Canal focado em economia e Bitcoin com Bernardo Braga.",
        links: {
            youtube: "https://youtube.com/@canalbettermoney",
            twitter: "https://x.com/eubernardobraga?t=t13OVwjg4L800SqGOcBCsw&s=09"
        },
        typeTag: "GRATUITO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-13',
        name: "Huberto Leal",
        category: Category.APRENDER,
        displayCategories: ["Mídia"],
        description: "Educação sobre Bitcoin e soberania financeira.",
        links: {
            youtube: "https://youtube.com/@HubertoLeal",
            website: "https://holdbtc100.com.br/"
        },
        typeTag: "GRATUITO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-4',
        name: "Madu (Eduarda Lobato)",
        category: Category.APRENDER,
        displayCategories: ["Mídia", "Cursos"],
        description: "Educadora Bitcoiner e maximalista da liberdade",
        links: {
            instagram: "https://instagram.com/eduardalobato",
            twitter: "https://x.com/eduardalobatoo?t=lwJliRIV2xUYGvbfN6K3jw&s=09",
            course: "https://eduardalobato.com/?fbclid=PAT01DUAOPOIJIeHRuA2FlbQIxMABzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAaclazBjosbcQh_fxYP5hvGtiVvW6qA72RpSwun3OPSFikSIKCOTYvlxlfi7lg_aem_Qj-fL8Rao1IqILYqEeZw"
        },
        typeTag: "GRATUITO & PAGO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-5',
        name: "Lorena Almada",
        category: Category.APRENDER,
        displayCategories: ["Mídia", "Cursos"],
        description: "Educadora e maximalista de Bitcoin",
        links: {
            instagram: "https://instagram.com/galmadalorena",
            twitter: "https://x.com/lorenaalmadag?t=eaVPYRg7U6lFYuCiUlc4ow&s=09",
            youtube: "https://youtube.com/@bitlorena"
        },
        typeTag: "GRATUITO & PAGO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-6',
        name: "Isabela Coser",
        category: Category.APRENDER,
        displayCategories: ["Mídia"],
        description: "Criadora de conteúdo Bitcoin. Focada em autocustódia e soberania financeira",
        links: {
            youtube: "https://youtube.com/@isabelacoser",
            twitter: "https://x.com/IsabelaCoserr?t=bl_CGzKOfRyNK_X0AhL8-Q&s=09",
            instagram: "https://instagram.com/isaacoser"
        },
        typeTag: "GRATUITO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-7',
        name: "Bipacast",
        category: Category.APRENDER,
        displayCategories: ["Podcasts"],
        description: "Podcast oficial da Bipa. Entrevistas com builders do ecossistema BR.",
        links: {
            spotify: "https://open.spotify.com/show/29wfTzh4MUGexba58jpl3w?si=q0ynP9jsSQuALMXMOzevDw",
            youtube: "https://youtube.com/@usebipa"
        },
        typeTag: "GRATUITO",
        iconType: 'podcast' as const,
        imageUrl: ""
    },
    {
        id: 'new-14',
        name: "Quarta Hold",
        category: Category.APRENDER,
        displayCategories: ["Podcasts"],
        description: "Podcast semanal sobre o mercado Bitcoin.",
        links: {
            youtube: "https://www.youtube.com/watch?v=9f9iKnAlquQ&list=PLoyrmIEQYfEd9DwYCOJepwZ1YXOImD2J6"
        },
        typeTag: "GRATUITO",
        iconType: 'podcast' as const,
        imageUrl: ""
    },
    {
        id: 'new-17',
        name: "Satslab",
        category: Category.APRENDER,
        displayCategories: ["Cursos"],
        description: "Educação técnica e prática sobre Bitcoin.",
        links: {
            website: "https://satslab.org/"
        },
        typeTag: "GRATUITO & PAGO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-18',
        name: "Mastering Seminars",
        category: Category.APRENDER,
        displayCategories: ["Cursos"],
        description: "Seminários técnicos avançados.",
        links: {
            website: "https://vinteum.org/mastering/"
        },
        typeTag: "GRATUITO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-19',
        name: "Bitcoin Creative",
        category: Category.APRENDER,
        displayCategories: ["Cursos"],
        description: "Treinamentos práticos em design, IA e marketing aplicados ao ecossistema Bitcoin.",
        links: {
            website: "https://bitcoincreative.org/"
        },
        typeTag: "GRATUITO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-20',
        name: "Bitcoin Dev Launchpad",
        category: Category.APRENDER,
        displayCategories: ["Cursos"],
        description: "Programa intensivo criado para capacitar programadores no ecossistema Bitcoin e Lightning Network.",
        links: {
            website: "https://vinteum.org/bdl/"
        },
        typeTag: "GRATUITO",
        iconType: 'video' as const,
        imageUrl: ""
    },
    {
        id: 'new-9',
        name: "Elidio Segundo",
        category: Category.APRENDER,
        displayCategories: ["Cursos", "Mídia"],
        description: "Educação e cursos sobre Bitcoin.",
        links: {
            instagram: "https://instagram.com/elidiosegundo"
        },
        typeTag: "PAGO",
        iconType: 'video' as const,
        imageUrl: ""
    },

    // CATEGORIA: PESSOAS
    {
        id: 'new-11',
        name: "Diego Kolling",
        category: Category.APRENDER,
        displayCategories: ["Pessoas"],
        description: "Bitcoiner & Head da Estratégia Bitcoin no @MeliuzBitcoin",
        links: {
            twitter: "https://x.com/diegokolling",
            instagram: "https://instagram.com/diegokolling"
        },
        typeTag: "TECH",
        iconType: 'group' as const,
        imageUrl: ""
    },
    {
        id: 'new-16',
        name: "Lucas Ferreira",
        category: Category.APRENDER,
        displayCategories: ["Pessoas"],
        description: "Diretor-executivo da @vinteum_org / organizador da @satsconf_. Já atuou na @ripioapp e @lightning.",
        links: {
            twitter: "https://x.com/lucasdcf?t=syFebaqrtPulIHNUwGlwaA&s=09"
        },
        typeTag: "COMUNIDADE",
        iconType: 'group' as const,
        imageUrl: ""
    },
    {
        id: 'new-10',
        name: "Narcelio",
        category: Category.APRENDER,
        displayCategories: ["Pessoas"],
        description: "Coder, cypherpunk, libertário, anarquista e criador de memes.",
        links: {
            twitter: "https://x.com/narcelio"
        },
        typeTag: "TECH",
        iconType: 'group' as const,
        imageUrl: ""
    }
];

export const RESOURCES: Resource[] = [
  ...APRENDER_DATA,

  // APRENDER - Leitura
  {
    id: '104',
    name: 'Bitcoin: A Moeda na Era Digital',
    description: 'O clássico brasileiro. A melhor introdução técnica e econômica em português.',
    category: Category.APRENDER,
    displayCategories: ['Leitura'],
    links: { amazon: 'https://www.amazon.com.br/Bitcoin-Moeda-na-Era-Digital/dp/8581190766/ref=sr_1_1?adgrpid=82879476442&dib=eyJ2IjoiMSJ9.zQK1H-zFI_gY2YLIrpQZhz3D3a1iZloq6Fy1Nxd3gr7Rsc_hF8vq0Own7npW8PMDQqc2ZKTAzoYOXatN-SKtWdrqYX7yT03zjpQ5NE7vs7096S_IC93Uwel09soYqwzvjhBi4siFbkS0GTDt0bMVH8w3GLGj0O-yKWN3bpjqg0CTBADP8iOZgDLFzKYgOyL23TFhuYIIUeZ-2Qvy6uYDYzIkWBQr2EcYz9N0FqQWT1ab1pNQRNKXI2sCdqVQMKHfgqFwuR_isN8vhYQGExc1u9V-zmgdu-extJGBOhh3ZW2M.ww4QhypLJ3iqA6wR5V0huP-IZA-yXrQgfiROGmDRodyA&dib_tag=se&hvadid=595790433333&hvdev=c&hvlocphy=1031864&hvnetw=g&hvqmt=e&hvrand=7704322915601535655&hvtargid=kwd-2113146947938&hydadcr=5923_13215558&keywords=a+moeda+da+era+digital&mcid=7528834960293d81a4f76c0723cfd91e&qid=1763759274&sr=8-1' },
    iconType: 'book',
    typeTag: 'LIVRO',
    highlight: true
  },
  {
    id: '101',
    name: 'O Padrão Bitcoin',
    description: 'A "Bíblia" do Bitcoin. Leitura obrigatória para entender os fundamentos econômicos.',
    category: Category.APRENDER,
    displayCategories: ['Leitura'],
    links: { amazon: 'https://www.amazon.com.br/Padr%C3%A3o-Bitcoin-alternativa-descentralizada-central/dp/9949745721/ref=asc_df_9949745721?mcid=9dcfcd9ae268389b908e3ca62b83bf62&tag=googleshopp00-20&linkCode=df0&hvadid=709884549979&hvpos=&hvnetw=g&hvrand=14512825788989400128&hvpone=&hvptwo=&hvqmt=&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=1031864&hvtargid=pla-913959708697&psc=1&language=pt_BR&gad_source=1' },
    iconType: 'book',
    typeTag: 'LIVRO',
    highlight: true
  },
  {
    id: '102',
    name: '101 Perguntas sobre Bitcoin',
    description: 'Respostas diretas para as principais dúvidas de quem está começando.',
    category: Category.APRENDER,
    displayCategories: ['Leitura'],
    links: { amazon: 'https://www.amazon.com.br/Perguntas-Sobre-Bitcoin-Breno-Brito/dp/6580885513/ref=asc_df_6580885513?mcid=b71d7803810a3e12bed7f_c4384539cb1&tag=googleshopp00-20&linkCode=df0&hvadid=709884550444&hvpos=&hvnetw=g&hvrand_I=6661323406950878259&hvpone=&hvptwo=&hvqmt=8_hvdev=c&hvdvcmdl=&hvlocint=8_hvlocphy=1031864&hvtargid=pla-2310651361836&psc=1&language=pt_BR&gad_source=1' },
    iconType: 'book',
    typeTag: 'LIVRO',
    highlight: true
  },
  {
    id: '109',
    name: 'Aprenda Bitcoin',
    description: 'Torne-se financeiramente soberano.',
    category: Category.APRENDER,
    displayCategories: ['Leitura'],
    links: { amazon: 'https://www.amazon.com.br/Aprenda-Bitcoin-Torne-se-financeiramente-soberano-ebook/dp/B0BJBPX1JL/' },
    iconType: 'book',
    typeTag: 'LIVRO',
    highlight: true
  },
  {
    id: '105',
    name: '21 Lições',
    description: 'Filosofia pura. O que aprendemos ao cair na toca do coelho do Bitcoin.',
    category: Category.APRENDER,
    displayCategories: ['Leitura'],
    links: { amazon: 'https://www.amazon.com.br/21-Li%C3%A7%C3%B5es-aprendi-caindo-Bitcoin/dp/6598439779/ref=sr_1_2?__mk_pt_BR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=35PDS3CXZZ013&dib=eyJ2IjoiMSJ9.IzBXNxJHamM6wXIFbWMCZmcU9_pkUZ4kydbXgldSW2FSII4e2qkiDwsXLZ5nrjZE2LFWHI_1eG0AIX9AXAJP5fgVAIDJmI0W3IQs2kpnQcUkQMoq_ThoJ7BRPvU9H3UxfQ0pzdl3sqxT8XpVutlkNDucMYmfa7uvRMc7soSkHZsvtcFCoZ7KTPjuL0M1kpoOt0MR6HcVvHhpiR1ylaJIJYkEZ8yWCzYHEYXZZXBMUd3iM-c1mNCTuSvjEEmZZzaXOdz-U5dMFNMr1h5N8801feotCrn_hGC0PzhNkNJMV_2c.-pHhTsPW39kOimiDkE37jFwXFYJgoCuoNnNKifwm5T0&dib_tag=se&keywords=21+li%C3%A7oes&qid=1763759714&sprefix=21+li%C3%A7oe%2Caps%2C266&sr=8-2' },
    iconType: 'book',
    typeTag: 'LIVRO',
    highlight: true
  },
  {
    id: '106',
    name: 'A Internet do Dinheiro',
    description: 'Uma coleção de palestras inspiradoras sobre o "porquê" do Bitcoin.',
    category: Category.APRENDER,
    displayCategories: ['Leitura'],
    links: { amazon: 'https://www.amazon.com.br/Internet-do-Dinheiro-Andreas-Antonopoulos/dp/8585265000/ref=sr_1_1?__mk_pt_BR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=38SNOXMSKE7PV&dib=eyJ2ljoiMSJ9.vwKxOZvjzymKMA25ebaDrM4ahHcC72_K2Jjyjoy_QKc200KS_XIQI07LzYqJ7jLexxhhRH5pl4oYhw_q-TXQ-UMEkoN2wouPX_QSQmHzi64048vQZtXJDvHJwoFjHsFVnuK1upTEeuRDnQsPCX9AeZ76FIK8RxlnhcZ15vAGJ1SHjleKPrSeOOPHP3IyQ3ESH037Z0N0OJKharrWHTvVnol4E5PYiYtmfYk0zJq8mRwy_htXVr-8XxEol38-N-nFl3bd_BJnqJvq6X4A-gb9D8aCk5Rx0WS_e5yKibVeoxM.A307Zu7gOPFnUfV-sO4rhUjXL33mumvRaicX29vHuwg&dib_tag=se&keywords=internet+do+dinheiro&qid=1763759765&sprefix=internet+do+dinehiro%2Caps%2C336&sr=8-1' },
    iconType: 'book',
    typeTag: 'LIVRO',
    highlight: true
  },
  {
    id: '107',
    name: 'O Livro de Satoshi',
    description: 'Os e-mails e posts originais de Satoshi Nakamoto, organizados e comentados.',
    category: Category.APRENDER,
    displayCategories: ['Leitura'],
    links: { amazon: 'https://www.amazon.com.br/Livro-Satoshi-colet%C3%A2nea-escritos-Nakamoto/dp/6588983042/ref=sr_1_1?__mk_pt_BR=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=2ABUX9B3KA9KT&dib=eyJ2ljoiMSJ9.NrwUTOA0yJUFv0WVOL9L8BxGou_S7ThMStR4VtUkdilW4AKvjEC5FAYjPzXJrbM2qD9808pfNSjL7rDGA0wiGquvOoZzOpBSepPCho0dNjstoq5oivsam3YBVxkkb1soAO1K30nS2pqhxXJxUU8UkhDMuDsZs0sbCkfQ9fetj_8h-Ke_f-y1gHwDiixZlfTjnAt06f-pqW_bEmA8NHheMyyPW0qgE9twq9OyJZS_GERUsA2vJA4ZutV3cOyMeOGkcO8k_vxB79fYZZNxfEwMCEn5hdabND9pOrBKUVPxRrWJ6E.Mf04WywVFP2ZkGWTz6zTkE2CGfGj2yYl5r8iqgY&dib_tag=se&keywords=o+livro+de+satoshi&qid=1763759796&sprefix=o+livro+de+satoshi%2Caps%2C323&sr=8-1&ufe_app_do%3Aamzn1.fos.6d798eae-cadf-45de-946a-f477d47705b9' },
    iconType: 'book',
    typeTag: 'LIVRO',
    highlight: true
  },
  {
    id: '108',
    name: 'Revista Plebs',
    description: 'Análise aprofundada de soberania, tecnologia e uso prático do Bitcoin.',
    category: Category.APRENDER,
    displayCategories: ['Leitura'],
    links: { website: 'https://plebs.substack.com/' },
    iconType: 'book',
    typeTag: 'REVISTA',
    highlight: true
  },

  // COMPRAR
  {
    id: '8',
    name: 'Bipa',
    description: 'Compre e venda Bitcoin via Pix de forma simples e rápida.',
    category: Category.COMPRAR,
    displayCategories: ['Corretoras'],
    links: { website: 'https://bipa.app/convite/IUXHJN' },
    iconType: 'shop',
    typeTag: 'CORRETORA',
    highlight: true
  },
  {
    id: '9',
    name: 'Stackfy',
    description: 'Compre Bitcoin via Lightning Network no Telegram. Sem KYC.',
    category: Category.COMPRAR,
    displayCategories: ['P2P'],
    links: { telegram: 'https://t.me/stack_fy_bot?start=46931BE8' },
    iconType: 'shop',
    typeTag: 'P2P',
    highlight: true
  },
  {
    id: '10',
    name: 'Satsfaction',
    description: 'P2P automatizado via Bot do Telegram. Ágil e privado.',
    category: Category.COMPRAR,
    displayCategories: ['P2P'],
    links: { telegram: 'https://t.me/SATSfaction_bot?start=ref_47476032' },
    iconType: 'shop',
    typeTag: 'P2P',
    highlight: true
  },
  {
    id: '11',
    name: 'Dig P2P',
    description: 'Plataforma P2P para compra e venda direta de Bitcoin.',
    category: Category.COMPRAR,
    displayCategories: ['P2P'],
    links: { website: 'https://www.dig.io/' },
    iconType: 'shop',
    typeTag: 'P2P',
    highlight: true
  },
  {
    id: '12',
    name: 'Alfred P2P',
    description: 'Plataforma P2P para compra e venda direta de Bitcoin.',
    category: Category.COMPRAR,
    displayCategories: ['P2P'],
    links: { website: 'https://www.alfredp2p.io/' },
    iconType: 'shop',
    typeTag: 'P2P',
    highlight: true
  },
  {
    id: '13',
    name: 'Plebsats',
    description: 'Plataforma P2P para compra e venda direta de Bitcoin.',
    category: Category.COMPRAR,
    displayCategories: ['P2P'],
    links: { website: 'https://plebsats.com/' },
    iconType: 'shop',
    typeTag: 'P2P'
  },
  {
    id: '14',
    name: 'SpikeToSpike',
    description: 'Compra e venda P2P.',
    category: Category.COMPRAR,
    displayCategories: ['P2P'],
    links: { website: 'https://spiketospike.com/' },
    iconType: 'shop',
    typeTag: 'P2P'
  },
  {
    id: '19',
    name: 'Azteco',
    description: 'Compre Bitcoin como se fosse recarga de celular. Vouchers pré-pagos.',
    category: Category.COMPRAR,
    displayCategories: ['Outras Formas'],
    links: { website: 'https://azte.co/' },
    iconType: 'shop',
    typeTag: 'VOUCHER'
  },

  // GUARDAR (Wallets)
  {
    id: '31',
    name: 'Trezor Safe 3',
    description: 'Carteira de hardware consolidada. Ótimo custo-benefício e foco em facilidade.',
    category: Category.GUARDAR,
    displayCategories: ['Cold Wallets'],
    links: { website: 'https://trezor.io/' },
    iconType: 'wallet',
    typeTag: 'COLD'
  },
  {
    id: '32',
    name: 'Blockstream Jade',
    description: 'Hardware wallet de código aberto e foco em privacidade e Liquid Network.',
    category: Category.GUARDAR,
    displayCategories: ['Cold Wallets'],
    links: { website: 'https://blockstream.com/jade/' },
    iconType: 'wallet',
    typeTag: 'COLD'
  },
  {
    id: '30',
    name: 'Coldcard Mk4',
    description: 'Hardware Wallet air-gapped (sem fio). Considerada a mais segura do mercado.',
    category: Category.GUARDAR,
    displayCategories: ['Cold Wallets'],
    links: { website: 'https://coldcard.com/' },
    iconType: 'wallet',
    typeTag: 'COLD'
  },
  {
    id: '33',
    name: 'Seedsigner',
    description: 'Um dispositivo open-source e offline que serve para gerar chaves (seed phrases) e assinar transações de Bitcoin',
    category: Category.GUARDAR,
    displayCategories: ['Cold Wallets'],
    links: { website: 'https://seedsigner.com/' },
    iconType: 'wallet',
    typeTag: 'COLD'
  },
  {
    id: '133',
    name: 'Krux',
    description: 'Firmware open-source para transformar dispositivos Kendryte K210 em Hardware Wallets.',
    category: Category.GUARDAR,
    displayCategories: ['Cold Wallets'],
    links: { website: 'https://selfcustody.github.io/krux/' },
    iconType: 'wallet',
    typeTag: 'COLD'
  },
  {
    id: '134',
    name: 'Stackbit',
    description: 'Soluções de backup em metal para proteger sua seed phrase contra fogo e água.',
    category: Category.GUARDAR,
    displayCategories: ['Outras Ferramentas de Autocustódia'],
    links: { website: 'https://stackbit.me/' },
    iconType: 'shield',
    typeTag: 'BACKUP'
  },

  // Hot Wallets
  {
    id: '35',
    name: 'Speed Wallet',
    description: 'Hot wallet focada em Lightning Network (pagamentos instantâneos).',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://links.speed.app/referral?referral_code=GK93HE' },
    iconType: 'wallet',
    typeTag: 'HOT',
    highlight: true
  },
  {
    id: '144',
    name: 'Strike',
    description: 'App financeiro global para pagamentos rápidos e baratos via Bitcoin.',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://strike.me/' },
    iconType: 'wallet',
    typeTag: 'HOT',
    highlight: true
  },
  {
    id: '145',
    name: 'Coinos',
    description: 'Carteira Bitcoin web com Lightning e Liquid.',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://coinos.io/register?redirect=/settings/shopify' },
    iconType: 'wallet',
    typeTag: 'HOT'
  },
  {
    id: '34',
    name: 'Satsails',
    description: 'Foco em ser uma solução completa para bitcoin, recebendo e enviando Bitcoin (On-chain, Lightning, Liquid) e fazendo conversão de stablecoins, como usdt e depix',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'], 
    links: { website: 'https://satsails.com/' },
    iconType: 'shield',
    typeTag: 'HOT' 
  },
  {
    id: '36',
    name: 'Wallet of Satoshi (WoS)',
    description: 'A Hot Wallet custodial mais simples para iniciar na Lightning.',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://walletofsatoshi.com/' },
    iconType: 'wallet',
    typeTag: 'HOT'
  },
  {
    id: '37',
    name: 'Blink',
    description: 'Hot wallet de fácil uso, com foco na Lightning Network.',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://blink.sv/' },
    iconType: 'wallet',
    typeTag: 'HOT'
  },
  {
    id: '38',
    name: 'Aqua Wallet',
    description: 'Carteira focada em todos os tipos de transação com bitcoin, nas redes liquid, lightinig e onchain e hoje dispõe de cartão.',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://aquawallet.io/' },
    iconType: 'wallet',
    typeTag: 'HOT'
  },
  {
    id: '39',
    name: 'BlueWallet',
    description: 'Hot wallet simples e popular para uso diário. Suporta On-chain e Lightning.',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://bluewallet.io/' },
    iconType: 'wallet',
    typeTag: 'HOT'
  },
  {
    id: '40',
    name: 'Phoenix Wallet',
    description: 'Carteira de Bitcoin auto-custodial, que utiliza a Lightning Network para transações rápidas e baratas',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://phoenix.acinq.co/' },
    iconType: 'wallet',
    typeTag: 'HOT'
  },
  {
    id: '41',
    name: 'Sparrow Wallet',
    description: 'Hot wallet de desktop avançada. Ótima para multi-assinaturas e controle de UTXOs.',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://sparrowwallet.com/' },
    iconType: 'wallet',
    typeTag: 'HOT'
  },
  {
    id: '140',
    name: 'Breez',
    description: 'Lightning wallet não custodial, com foco em ponto de venda e podcasting 2.0.',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://breez.technology/' },
    iconType: 'wallet',
    typeTag: 'HOT'
  },
  {
    id: '141',
    name: 'Zebedee',
    description: 'Carteira focada em jogos e recompensas na Lightning Network.',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://zebedee.io/' },
    iconType: 'wallet',
    typeTag: 'HOT'
  },
  {
    id: '142',
    name: 'Bitkit',
    description: 'Carteira poderosa e fácil de usar que combina On-chain e Lightning.',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://bitkit.to/' },
    iconType: 'wallet',
    typeTag: 'HOT'
  },
  {
    id: '143',
    name: 'Blockstream Green',
    description: 'Carteira móvel e desktop segura com suporte a Liquid e Multisig.',
    category: Category.GUARDAR,
    displayCategories: ['Hot Wallets'],
    links: { website: 'https://blockstream.com/green/' },
    iconType: 'wallet',
    typeTag: 'HOT'
  },

  // GASTAR
  // CATEGORIA: Cartão Bitcoin Only
  {
    id: 'gastar-card-1',
    name: 'Cartão Bipa',
    description: 'Cartão de crédito que usa bitcoin como colateral',
    category: Category.GASTAR,
    displayCategories: ['Cartão Bitcoin Only'],
    links: { website: 'https://bipa.app/convite/IUXHJN' },
    iconType: 'card',
    typeTag: 'CARTÃO',
    highlight: true
  },
  {
    id: 'gastar-card-2',
    name: 'The Bitcoin Company',
    description: 'Cartão pré-pago global que oferece cashback em Bitcoin (Satoshis) em suas compras. Entre com o código: V3CNG6',
    category: Category.GASTAR,
    displayCategories: ['Cartão Bitcoin Only'],
    links: { website: 'https://thebitcoincompany.com/' },
    iconType: 'card',
    typeTag: 'CARTÃO',
    highlight: true
  },

  // CATEGORIA: Cartão Not Bitcoin Only
  {
    id: 'gastar-card-3',
    name: 'Kast Finance',
    description: 'Solução de cartão pré-pago focado na América Latina, permitindo gastar Bitcoin e outras moedas',
    category: Category.GASTAR,
    displayCategories: ['Cartão Not Bitcoin Only'],
    links: { website: 'https://apps.apple.com/sg/app/kast-finance/id6479701765' },
    iconType: 'card',
    typeTag: 'APP',
    highlight: true
  },
  {
    id: 'gastar-card-4',
    name: 'RedotPay',
    description: 'Cartão virtual e físico para pagamentos internacionais, usando Bitcoin (e outras moedas) como fonte de saldo.',
    category: Category.GASTAR,
    displayCategories: ['Cartão Not Bitcoin Only'],
    links: { website: 'https://wap.redotpay.com/pt/invite/?referralId=ninr4' },
    iconType: 'card',
    typeTag: 'APP',
    highlight: true
  },

  // Lugares
  {
    id: '15',
    name: 'BTC Map',
    description: 'Encontre lugares que aceitam Bitcoin ao redor do mundo.',
    category: Category.GASTAR,
    displayCategories: ['Lugares'],
    links: { website: 'https://btcmap.org/' },
    iconType: 'map',
    typeTag: 'MAPA'
  },
  {
    id: '50',
    name: 'Bitcoin É Aqui (Rolante/RS)',
    description: 'A cidade mais bitcoiner do Brasil. Exemplo mundial de economia circular.',
    category: Category.GASTAR,
    displayCategories: ['Lugares'],
    links: { instagram: 'https://instagram.com/bitcoinrolante' },
    iconType: 'map',
    typeTag: 'COMUNIDADE'
  },
  {
    id: '51',
    name: 'Praia Bitcoin (Jericoacoara)',
    description: 'Economia circular em um dos destinos turísticos mais belos do Brasil.',
    category: Category.GASTAR,
    displayCategories: ['Lugares'],
    links: { instagram: 'https://instagram.com/bitcoinbeachbr' },
    iconType: 'map',
    typeTag: 'COMUNIDADE'
  },
  {
    id: '53',
    name: 'Bitcoin Amantikir', 
    description: 'Adoção em Santo Antônio do Pinhal. Natureza e soberania.',
    category: Category.GASTAR,
    displayCategories: ['Lugares'],
    links: { instagram: 'https://instagram.com/bitcoin_amantikir' },
    iconType: 'map',
    typeTag: 'COMUNIDADE'
  },
  
  // Serviços
  {
    id: '55', 
    name: 'Sats Capital',
    description: 'Serviços financeiros e investimentos focados em Bitcoin.',
    category: Category.GASTAR,
    displayCategories: ['Serviços'],
    links: { website: 'https://app.satscapital.com.br/indication?emailcrypt=U2FsdGVkX1Bezs9wwrMf2favfXTVc8XAQFMJmhkXC80FGikZPCPxi8PIRouE' }, 
    iconType: 'shop',
    typeTag: 'SERVIÇO',
    highlight: true
  },
  {
    id: '14', 
    name: 'Bitrefill',
    description: 'Compre gift cards e recargas de celular com Bitcoin.',
    category: Category.GASTAR,
    displayCategories: ['Serviços'],
    links: { website: 'https://bitrefill.com/invite/dc13hs76' }, 
    iconType: 'shop',
    typeTag: 'SERVIÇO',
    highlight: true
  },
  {
    id: '16', 
    name: 'Satsback',
    description: 'Ganhe satoshis de volta em suas compras online.',
    category: Category.GASTAR,
    displayCategories: ['Serviços'],
    links: { website: 'https://satsback.com/' },
    iconType: 'shop',
    typeTag: 'SERVIÇO'
  },

  // RECEBER
  {
    id: '200',
    name: 'Pague Bit',
    description: 'Solução simples para receber pagamentos em Bitcoin.',
    category: Category.RECEBER,
    links: { website: 'https://admin.paguebit.com/login?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAdGRzdgOPRZ5leHRuA2FlbQIxMQBzcnRjBmFwcF9pZA81NjcwNjczNDMzNTI0MjcAAafvisRzzin4MPs6HSTtl2-00Wj-qVG0PBqljzAxDAOb4k4J1VjiZwfTS4Fbfg_aem3flm-LuSEmZb4qj2m30CXg' },
    iconType: 'qr',
    typeTag: 'PAGAMENTOS'
  },

  // REUNIR
  {
    id: 'reunir-1',
    name: 'Satsconf',
    category: Category.REUNIR,
    displayCategories: ["Locais Definidos"], // Split category
    description: 'A maior conferência anual de Bitcoin no Brasil, focada em soberania e tecnologia.',
    links: {
      website: "https://satsconf.com.br/",
      youtube: "https://youtube.com/@satsconf",
      instagram: "https://instagram.com/satsconf",
      twitter: "https://x.com/satsconf_"
    },
    typeTag: "EVENTO ANUAL",
    iconType: 'group',
    imageUrl: "" 
  },
  {
    id: 'reunir-2',
    name: 'Casa 21',
    category: Category.REUNIR,
    displayCategories: ["Locais Definidos"],
    description: 'Espaço físico em São Paulo (SP) dedicado a desenvolvedores, tecnologia e comunidade.',
    links: {
      website: "https://vinteum.org/",
      instagram: "https://instagram.com/vinteum_org",
      twitter: "https://x.com/vinteum_org",
      discord: "https://discord.gg/vinteum"
    },
    typeTag: "ESPAÇO FÍSICO / MEETUP", // Standardized
    iconType: 'group',
    imageUrl: ""
  },
  {
    id: 'reunir-3',
    name: 'Go BTC',
    category: Category.REUNIR,
    displayCategories: ["Locais a Definir & Online"],
    description: 'Organização de eventos presenciais e meetups distribuídos pelo Brasil.',
    links: {
      instagram: "https://instagram.com/gobtc.com.br",
      website: "https://gobtc.com.br/"
    },
    typeTag: "MEETUPS",
    iconType: 'group',
    imageUrl: ""
  },
  {
    id: 'reunir-4',
    name: 'Bitups',
    category: Category.REUNIR,
    displayCategories: ["Locais a Definir & Online"],
    description: 'Organiza eventos presenciais pelo Brasil e oferece aulas online focadas em educação.',
    links: {
      website: "https://bitups.org/",
      instagram: "https://instagram.com/bitups"
    },
    typeTag: "MEETUPS / AULAS ONLINE", // Standardized
    iconType: 'group',
    imageUrl: ""
  },
  {
    id: 'reunir-5',
    name: 'Satoshes',
    category: Category.REUNIR,
    displayCategories: ["Locais a Definir & Online"],
    description: 'Eventos e aulas online focados na educação de mulheres sobre Bitcoin.',
    links: {
      instagram: "https://instagram.com/satosheschain",
      twitter: "https://x.com/satosheschain"
    },
    typeTag: "EVENTOS / AULAS PARA MULHERES", // Standardized
    iconType: 'group',
    imageUrl: ""
  },
  {
    id: 'reunir-6',
    name: 'Clube Bitcoin Olinda',
    category: Category.REUNIR,
    displayCategories: ["Locais Definidos"],
    description: 'Meetups presenciais para a comunidade Bitcoin em Olinda.',
    links: {
      instagram: "https://instagram.com/clubebitcoinolinda"
    },
    typeTag: "CLUBE",
    iconType: 'group',
    imageUrl: ""
  },
  {
    id: 'reunir-7',
    name: 'Clube Bitcoin Vitória',
    category: Category.REUNIR,
    displayCategories: ["Locais Definidos"],
    description: 'Encontros da comunidade bitcoiner no Espírito Santo.',
    links: {
      instagram: "https://instagram.com/clube.bitcoin.vitoria"
    },
    typeTag: "CLUBE",
    iconType: 'group',
    imageUrl: ""
  },
  {
    id: 'reunir-8',
    name: 'Clube Bitcoin São Paulo',
    category: Category.REUNIR,
    displayCategories: ["Locais Definidos"],
    description: 'Ponto de encontro da maior comunidade Bitcoin de São Paulo.',
    links: {
      instagram: "https://instagram.com/clubebitcoinsp"
    },
    typeTag: "CLUBE",
    iconType: 'group',
    imageUrl: ""
  },
  {
    id: 'reunir-9',
    name: 'Bitdevs',
    category: Category.REUNIR,
    displayCategories: ["Locais a Definir & Online"],
    description: 'Comunidade de desenvolvedores e entusiastas de tecnologia Bitcoin.',
    links: {
      website: "https://bitdevs.org",
      discord: "https://discord.gg/vinteum"
    },
    typeTag: "DEVS",
    iconType: 'group',
    imageUrl: ""
  },
  {
    id: 'reunir-10',
    name: 'Bitcoin Cabuloso',
    category: Category.REUNIR,
    displayCategories: ["Locais a Definir & Online"],
    description: 'Movimento que une Bitcoin e arte de rua, espalhando a mensagem.',
    links: {
      instagram: "https://instagram.com/bitcoin.cabuloso"
    },
    typeTag: "ARTE / MOVIMENTO", // Standardized
    iconType: 'group',
    imageUrl: ""
  },

  // FERRAMENTAS
  {
    id: '20',
    name: 'Mempool.space',
    description: 'Visualize a blockchain e taxas de transação em tempo real.',
    category: Category.FERRAMENTAS,
    links: { website: 'https://mempool.space' },
    iconType: 'tool',
    typeTag: 'ESSENCIAL'
  },
  {
    id: '27',
    name: 'Timechain Calendar',
    description: 'Calendário histórico e visual do Bitcoin.',
    category: Category.FERRAMENTAS,
    links: { website: 'https://timechaincalendar.com/pt' },
    iconType: 'tool',
    typeTag: 'UTILITÁRIO'
  },
  // Updated Hold BTC 100
  {
    id: 'new-15',
    name: "Hold BTC 100",
    category: Category.FERRAMENTAS,
    description: "Projeto com diversos conteúdos e ferramentas para entender o bitcoin e assuntos correlatos",
    links: {
        website: "https://holdbtc100.com.br/"
    },
    typeTag: "GRATUITO", 
    iconType: 'tool',
    imageUrl: ""
  },
  {
    id: '26',
    name: 'Calculadora de Bitcoin',
    description: 'Converta Reais para Satoshis e faça simulações.',
    category: Category.FERRAMENTAS,
    links: { website: 'https://www.areabitcoin.com.br/calculadora-bitcoin' },
    iconType: 'tool',
    typeTag: 'UTILITÁRIO'
  },
  {
    id: 'tool-boltz',
    name: 'Boltz',
    description: 'Trocas entre Lightning e Bitcoin onchain com foco em privacidade.',
    category: Category.FERRAMENTAS,
    links: { website: 'https://boltz.exchange/' },
    iconType: 'tool',
    typeTag: 'SWAP'
  },
  {
    id: 'tool-calc-aposentadoria',
    name: 'Calculadora Aposentadoria Bitcoin',
    description: 'Simule seu futuro com Bitcoin.',
    category: Category.FERRAMENTAS,
    links: { website: 'https://calc.bitcoineracademy.com/?currentAge=30&lifeExpectancy=86&currentSavings=0.5&annualBuy=0&bitcoinCagr=20&desiredRetirementIncome=120000&inflationRate=2&optimized=true' },
    iconType: 'tool',
    typeTag: 'SIMULAÇÃO'
  },
  {
    id: 'tool-calc-dca',
    name: 'Calculadora DCA',
    description: 'Simule aportes recorrentes (Dollar Cost Averaging).',
    category: Category.FERRAMENTAS,
    links: { website: 'https://calculadoradca.areabitcoin.com.br/?amount=100&frequency=monthly&period=4y&initial=1000&scale=linear' },
    iconType: 'tool',
    typeTag: 'SIMULAÇÃO'
  },

  // OUTROS (Originally VAGAS - Renamed or re-used category)
  // Mapping to Category.OUTROS
  {
    id: 'outros-1',
    name: 'Bitvocation',
    description: 'Encontre vocação e trabalho na indústria Bitcoin.',
    category: Category.OUTROS,
    displayCategories: ['Vagas'],
    links: { website: 'https://bitvocation.com/' },
    iconType: 'tool',
    typeTag: 'CARREIRA'
  },
  {
    id: 'outros-2',
    name: 'Trezor Academy',
    description: 'Foco em educação através de encontros presenciais.',
    category: Category.OUTROS,
    displayCategories: ['Iniciativas Internacionais'],
    links: { website: 'https://academy.trezor.io/', twitter: 'https://x.com/TrezorAcademy' },
    iconType: 'group',
    typeTag: 'EDUCAÇÃO'
  },
  {
    id: 'outros-3',
    name: 'Libreria de Satoshi',
    description: 'Cursos sobre bitcoin para estudantes em vários níveis.', // Type updated to Cursos
    category: Category.OUTROS,
    displayCategories: ['Iniciativas Internacionais'],
    links: { website: 'https://libreriadesatoshi.com/', twitter: 'https://x.com/libdesatoshi?lang=en' },
    iconType: 'group',
    typeTag: 'EDUCAÇÃO'
  },
  {
    id: 'outros-4',
    name: 'BTC Dada',
    description: 'Iniciativa africana com foco na educação de mulheres sobre bitcoin.',
    category: Category.OUTROS,
    displayCategories: ['Iniciativas Internacionais'],
    links: { website: 'https://btcdada.com/', twitter: 'https://x.com/btc_dada', instagram: 'https://www.instagram.com/btc_dada/' },
    iconType: 'group',
    typeTag: 'EDUCAÇÃO'
  },
  {
    id: 'outros-5',
    name: 'La Crypta',
    description: 'Comunidade Bitcoiner Argentina.',
    category: Category.OUTROS,
    displayCategories: ['Iniciativas Internacionais'],
    links: { website: 'https://lacrypta.ar/en', twitter: 'https://x.com/LaCryptaOk', instagram: 'https://www.instagram.com/lacryptaok/' },
    iconType: 'group',
    typeTag: 'COMUNIDADE'
  },
  {
    id: '52',
    name: 'Bitcoin Beach (El Zonte)',
    description: 'Onde tudo começou. A economia circular de El Salvador.',
    category: Category.OUTROS,
    displayCategories: ['Iniciativas Internacionais'],
    links: { website: 'https://www.bitcoinbeach.com/' },
    iconType: 'map',
    typeTag: 'COMUNIDADE'
  },
];

export const getIcon = (type: Resource['iconType']) => {
  switch (type) {
    case 'video': return <Youtube className="w-6 h-6" />;
    case 'shop': return <ShoppingCart className="w-6 h-6" />;
    case 'wallet': return <Smartphone className="w-6 h-6" />;
    case 'map': return <MapPin className="w-6 h-6" />;
    case 'group': return <Users className="w-6 h-6" />;
    case 'podcast': return <Mic className="w-6 h-6" />;
    case 'tool': return <Wrench className="w-6 h-6" />;
    case 'job': return <Briefcase className="w-6 h-6" />;
    case 'book': return <Book className="w-6 h-6" />;
    case 'shield': return <Shield className="w-6 h-6" />;
    case 'card': return <CreditCard className="w-6 h-6" />;
    case 'qr': return <QrCode className="w-6 h-6" />;
    default: return <Monitor className="w-6 h-6" />;
  }
};
