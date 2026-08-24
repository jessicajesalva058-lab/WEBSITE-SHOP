import React from "react";
import Link from "next/link";
import {
  Search,
  Bell,
  HelpCircle,
  Globe,
  ShoppingBag,
  ChevronRight,
  ShieldCheck,
  RotateCcw,
  Truck,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// --- Helper function for SEO-friendly URLs ---
const slugify = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");

// --- 1. SHOPEE MALL COMPONENT (HOVER EFFECTS REMOVED) ---
function ShopeeMallSection() {
  const brands = [
    {
      name: "Watsons",
      id: "watsons",
      productImg:
        "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=300&auto=format&fit=crop&q=80",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ4mKmpYfuL_mo14UMW3mVEmCXwaKLAkU8EtuFZPACfAQ&s=10",
    },
    {
      name: "S&R",
      id: "snr",
      productImg:
        "https://images.unsplash.com/photo-1534723452862-4c874018d66d?w=300&auto=format&fit=crop&q=80",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQevuGLlMsqy1xIE-YjGP059xcvAnKgv_RdzD3N9S0Xg&s=10",
    },
    {
      name: "Kleenfant",
      id: "kleenfant",
      productImg:
        "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=300&auto=format&fit=crop&q=80",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvlCXB3NoTxZvEfAYffC203_8PBbAA6KE3ecA8DFyMAQ&s",
    },
    {
      name: "Uni-Love",
      id: "uni-love",
      productImg:
        "https://images.unsplash.com/photo-1555252333-9f8e92e65df9?w=300&auto=format&fit=crop&q=80",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLQ0FkkOG7j-4wjEtqUlP8iVkzia5iVJvqNh2Jup2wVg&s=10",
    },
    {
      name: "Alaska",
      id: "alaska",
      productImg:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQugS0wakfHFopIljvcjpu9dbQuyL6j8nQ_K7dgCM15jw&s=10",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVyjPboY-63MdxbNxcZ_-gKMhBh7En35IakPmhd976UA&s=10",
    },
    {
      name: "Lovito",
      id: "lovito",
      productImg:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=300&auto=format&fit=crop&q=80",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTTfRvbVZ3sjSjaxST50V6AGSJ1p3K31virtKAdZrdzg&s=10",
    },
    {
      name: "Nestle",
      id: "nestle",
      productImg:
        "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=300&auto=format&fit=crop&q=80",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTztO_DLV_Oa4Q2QKbFv_NCiLS5RfmO59tCjFsZP_2b5ACih6-8Mav2CeM&s=10",
    },
    {
      name: "St. Ives",
      id: "st-ives",
      productImg:
        "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=300&auto=format&fit=crop&q=80",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbxhs9N3YaG3u-VUWt5GDtoVecmDE8LSMFbFL8LQDm&s",
    },
    {
      name: "Maybelline",
      id: "maybelline",
      productImg:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=300&auto=format&fit=crop&q=80",
      logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVHeeAADUcoGgA61n7VwZcK__1waSrVQjjFktEjclNIw&s=10",
    },
    {
      name: "Samsung",
      id: "samsung",
      productImg:
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300&auto=format&fit=crop&q=80",
      logo: "data:image/png;base64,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",
    },
  ];

  return (
    <Card className="bg-white rounded-xs border-none shadow-sm overflow-hidden">
      <div className="flex items-center justify-between p-4 border-b border-gray-100">
        <div className="flex items-center gap-6">
          <span className="text-red-600 font-bold text-lg tracking-tight">
            SHOPEE MALL
          </span>
          <div className="hidden md:flex items-center gap-4 text-xs text-gray-700">
            <span className="flex items-center gap-1">
              <ShieldCheck size={14} className="text-red-500" /> 100% Authentic
            </span>
            <span className="flex items-center gap-1">
              <RotateCcw size={14} className="text-red-500" /> 15-Day Returns
            </span>
            <span className="flex items-center gap-1">
              <Truck size={14} className="text-red-500" /> Guaranteed Delivery
            </span>
          </div>
        </div>
        <Link
          href="/shopee-mall"
          className="text-red-500 text-xs flex items-center font-medium"
        >
          See All{" "}
          <ChevronRight
            size={14}
            className="ml-1 bg-red-500 text-white rounded-full p-0.5"
          />
        </Link>
      </div>

      <div className="grid grid-cols-12 gap-4 p-4">
        <Link
          href="/shopee-mall/promo"
          className="col-span-12 md:col-span-4 bg-gradient-to-b from-red-800 to-red-600 rounded-xs p-6 text-white flex flex-col justify-between relative overflow-hidden min-h-[300px]"
        >
          <div className="space-y-2 z-10">
            <Badge className="bg-white text-red-600 font-bold">
              Shopee Mall
            </Badge>
            <h2 className="text-3xl font-extrabold uppercase leading-tight tracking-wider">
              Siguradong <br />
              <span className="text-yellow-300 text-4xl">MURA</span>
            </h2>
            <p className="bg-blue-600 text-white text-xs font-bold px-2 py-1 inline-block rounded-xs">
              LOWEST PRICE GUARANTEED
            </p>
          </div>
          <p className="text-[10px] opacity-75 z-10">
            Per DTI Fair Trade Permit No. FTEB-264063 Series of 2026
          </p>
        </Link>

        <div className="col-span-12 md:col-span-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {brands.map((brand, idx) => (
            <Link
              key={idx}
              href={`/brand/${brand.id}`}
              className="flex flex-col items-center justify-between p-2 rounded-xs border border-gray-100 bg-white"
            >
              <div className="relative w-full h-36 bg-gray-50 rounded-xs flex items-center justify-center overflow-hidden">
                <img
                  src={brand.productImg}
                  alt={brand.name}
                  className="w-full h-28 object-contain"
                />
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[90%] h-9 bg-white rounded-full shadow-md border border-gray-100 px-3 py-1.5 flex items-center justify-center overflow-hidden">
                  <img
                    src={brand.logo}
                    alt={`${brand.name} Logo`}
                    className="max-w-full max-h-full w-auto h-auto object-contain object-center"
                  />
                </div>
              </div>

              <div className="text-center mt-2 w-full">
                <span className="text-xs font-bold text-red-600 tracking-wide uppercase block">
                  SHOP NOW
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Card>
  );
}

// --- 2. DAILY DISCOVER COMPONENT ---
function DailyDiscoverSection() {
  const products = [
    {
      id: "1",
      title: "8Ply Milk Cotton Yarn Wool Thread For Knitting",
      price: "₱28",
      discount: "-79%",
      badge: "Preferred",
      sold: "10K+ sold",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTShGhEJO_YS-hWqh_wgddVexIo1PY8iXGtHNMe92RsQ&s=10",
    },
    {
      id: "2",
      title: "CUCUMBER MELON perfume for women long lasting",
      price: "₱115",
      discount: "-28%",
      badge: "Preferred",
      sold: "10K+ sold",
      image:
        "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300&auto=format&fit=crop&q=80",
    },
    {
      id: "3",
      title: "Trolley Cart Organizer 2/3/4/5 Tier Multipurpose",
      price: "₱139",
      discount: "-51%",
      badge: "Preferred",
      sold: "10K+ sold",
      image:
        "https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=300&auto=format&fit=crop&q=80",
    },
    {
      id: "4",
      title: "Paint Remover Powerful Formula Quick Clean",
      price: "₱76",
      discount: "-62%",
      badge: "Preferred",
      sold: "10K+ sold",
      image:
        "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=300&auto=format&fit=crop&q=80",
    },
    {
      id: "5",
      title: "High quality rubber shoes Black school sneakers",
      price: "₱121",
      discount: "-17%",
      badge: "",
      sold: "10K+ sold",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&auto=format&fit=crop&q=80",
    },
    {
      id: "6",
      title: "Newborn Care Set Baby Gentle Wash & Lotion",
      price: "₱79",
      discount: "",
      badge: "",
      sold: "10K+ sold",
      image:
        "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=300&auto=format&fit=crop&q=80",
    },
    {
      id: "7",
      title: "Wireless Bluetooth Earbuds Noise Cancelling",
      price: "₱199",
      discount: "-45%",
      badge: "Preferred",
      sold: "8K+ sold",
      image:
        "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&auto=format&fit=crop&q=80",
    },
    {
      id: "8",
      title: "Portable Mini Fan Rechargeable USB Handheld",
      price: "₱65",
      discount: "-30%",
      badge: "",
      sold: "15K+ sold",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCCAVty9ySG_9yQcsrb6OFVxKf7wyDJqzbMXsTGmpIYQ&s=10",
    },
    {
      id: "9",
      title: "Stainless Steel Insulated Water Tumbler 1L",
      price: "₱249",
      discount: "-50%",
      badge: "Preferred",
      sold: "20K+ sold",
      image:
        "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&auto=format&fit=crop&q=80",
    },
    {
      id: "10",
      title: "Non-stick Frying Pan Induction Bottom 24cm",
      price: "₱189",
      discount: "-35%",
      badge: "",
      sold: "5K+ sold",
      image:
        "https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=300&auto=format&fit=crop&q=80",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="bg-white p-3 text-center border-b-4 border-[#ee4d2d] shadow-xs sticky top-0 z-20">
        <h2 className="text-[#ee4d2d] font-bold text-sm uppercase tracking-wide">
          Daily Discover
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2">
        {products.map((item, idx) => (
          <Link
            key={idx}
            href={`/product/${item.id}`}
            className="group relative rounded-xs border border-transparent hover:border-[#ee4d2d] hover:shadow-[0_1px_20px_0_rgba(0,0,0,0.08)] hover:-translate-y-[2px] transition-all duration-150 cursor-pointer bg-white flex flex-col justify-between overflow-hidden"
          >
            <div className="relative w-full aspect-square bg-gray-100 flex items-center justify-center overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
              />
              {item.discount && (
                <div className="absolute top-0 right-0 bg-yellow-100 text-[#ee4d2d] text-[10px] font-bold px-1 py-0.5 z-10">
                  {item.discount}
                </div>
              )}
            </div>

            <div className="p-2 space-y-2 flex-1 flex flex-col justify-between">
              <p className="text-xs text-gray-800 line-clamp-2 leading-tight group-hover:text-[#ee4d2d] transition-colors">
                {item.badge && (
                  <span className="bg-[#ee4d2d] text-white text-[9px] px-1 py-0.5 mr-1 rounded-xs font-semibold inline-block">
                    {item.badge}
                  </span>
                )}
                {item.title}
              </p>

              <div className="flex items-center justify-between text-xs">
                <span className="text-[#ee4d2d] font-semibold text-sm">
                  {item.price}
                </span>
                <span className="text-[10px] text-gray-400">{item.sold}</span>
              </div>
            </div>

            <div className="w-full bg-[#ee4d2d] text-white text-[11px] text-center py-1.5 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-150">
              Find Similar
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

// --- 3. MAIN PAGE (DEFAULT EXPORT REQUIRED BY NEXT.JS) ---
export default function ShopeeHomepage() {
  const quickActions = [
    { title: "Refer For Rewards", img: "/1..webp" },
    { title: "Siguradong Mura", img: "/2..gif" },
    { title: "Fulfilled by Shopee", img: "/3..webp" },
    { title: "Flash Deals", img: "/11..webp" },
    { title: "Free Shipping & Vouchers", img: "/22..webp" },
    { title: "Shopee Beauty", img: "/33..webp" },
    { title: "Shopee Loyalty", img: "/111..webp" },
    { title: "Partner Promos", img: "/222..webp" },
    { title: "Coins Rewards", img: "/333..webp" },
  ];

  const categories = [
    {
      title: "Men's Apparel",
      img: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Mobiles & Gadgets",
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Mobiles Accessories",
      img: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Home Entertainment",
      img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Babies & Kids",
      img: "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Home & Living",
      img: "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Groceries",
      img: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Toys, Games & Collectibles",
      img: "https://images.unsplash.com/photo-1566576912321-d58ddd7a6088?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Women's Bags",
      img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Women's Apparel",
      img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Health & Personal Care",
      img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Makeup & Fragrances",
      img: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Home Appliances",
      img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Laptops & Computers",
      img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Cameras",
      img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Sports & Travel",
      img: "https://images.unsplash.com/photo-1517649763962-0c623266010b?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Men's Bags & Accessories",
      img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=150&auto=format&fit=crop&q=80",
    },
    {
      title: "Men's Shoes",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=150&auto=format&fit=crop&q=80",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">
      <header className="bg-gradient-to-b from-[#f53d2d] to-[#f63] text-white">
        <div className="max-w-6xl mx-auto flex justify-between items-center text-xs py-1 px-4">
          <div className="flex gap-3">
            <Link href="/seller" className="hover:opacity-80">
              Seller Centre
            </Link>
            <Link href="/start-selling" className="hover:opacity-80">
              Start Selling
            </Link>
            <Link href="/download" className="hover:opacity-80">
              Download
            </Link>
            <span className="hover:opacity-80 cursor-pointer">
              Follow us on
            </span>
          </div>
          <div className="flex gap-4 items-center">
            <Link
              href="/notifications"
              className="flex items-center gap-1 hover:opacity-80"
            >
              <Bell size={14} /> Notifications
            </Link>
            <Link
              href="/help"
              className="flex items-center gap-1 hover:opacity-80"
            >
              <HelpCircle size={14} /> Help
            </Link>
            <span className="flex items-center gap-1 cursor-pointer hover:opacity-80">
              <Globe size={14} /> English
            </span>
          </div>
        </div>

        <div className="max-w-6xl mx-auto flex items-center justify-between py-4 px-4 gap-8">
          <Link
            href="/"
            className="flex items-center gap-2 text-2xl font-bold tracking-tight hover:opacity-95"
          >
            <ShoppingBag className="h-8 w-8" />
            <span>Shopee</span>
          </Link>

          <div className="flex-1 max-w-3xl">
            <div className="relative flex items-center">
              <Input
                placeholder="Sign up and get 100% off on your first order"
                className="bg-white text-black pr-14 h-10 border-none shadow-sm rounded-xs focus-visible:ring-0"
              />
              <Button
                size="icon"
                className="absolute right-1 bg-[#fb5533] hover:bg-[#e74c2c] h-8 w-12 rounded-xs"
              >
                <Search className="h-4 w-4 text-white" />
              </Button>
            </div>
            <div className="flex gap-3 text-xs mt-1 opacity-90 overflow-hidden whitespace-nowrap">
              <Link href="/search?q=baggy-pants" className="hover:opacity-80">
                Baggy Pants
              </Link>
              <Link href="/search?q=butane-stove" className="hover:opacity-80">
                Butane Gas Stove Portable Set
              </Link>
              <Link href="/search?q=neon-lights" className="hover:opacity-80">
                Neon Strip Lights
              </Link>
              <Link href="/search?q=cctv" className="hover:opacity-80">
                Dual Lens CCTV Camera
              </Link>
              <Link href="/official-stores" className="hover:opacity-80">
                Official Store
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        <div className="grid grid-cols-9 gap-2 bg-white p-4 rounded-xs shadow-xs text-center">
          {quickActions.map((item, idx) => (
            <Link
              key={idx}
              href={`/m/${slugify(item.title)}`}
              className="group flex flex-col items-center gap-2 cursor-pointer hover:-translate-y-[1px] transition-transform duration-100"
            >
              <div className="w-11 h-11 rounded-2xl border border-gray-100 flex items-center justify-center bg-gray-50 overflow-hidden group-hover:border-gray-200">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover p-1 group-hover:scale-105 transition-transform duration-150"
                />
              </div>
              <span className="text-[12px] text-gray-700 leading-tight group-hover:text-[#ee4d2d] transition-colors">
                {item.title}
              </span>
            </Link>
          ))}
        </div>

        <Card className="p-4 bg-white rounded-xs shadow-xs border-none">
          <h2 className="text-gray-500 font-semibold text-xs uppercase mb-3 tracking-wider">
            Categories
          </h2>
          <div className="grid grid-cols-9 grid-rows-2 gap-px bg-gray-200 border border-gray-200 overflow-hidden">
            {categories.map((cat, idx) => (
              <Link
                key={idx}
                href={`/category/${slugify(cat.title)}`}
                className="group bg-white p-3 flex flex-col items-center justify-center text-center cursor-pointer border border-transparent hover:border-[#ee4d2d]/30 hover:shadow-[0_2px_10px_0_rgba(0,0,0,0.1)] hover:-translate-y-[2px] hover:z-20 transition-all duration-150 relative"
              >
                <div className="w-14 h-14 rounded-full bg-gray-50 mb-2 flex items-center justify-center text-xs text-gray-400 overflow-hidden">
                  <img
                    src={cat.img}
                    alt={cat.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-150"
                  />
                </div>
                <span className="text-xs text-gray-800 line-clamp-2 leading-tight group-hover:text-[#ee4d2d] transition-colors">
                  {cat.title}
                </span>
              </Link>
            ))}
          </div>
        </Card>

        <ShopeeMallSection />
        <DailyDiscoverSection />
      </main>
    </div>
  );
}
