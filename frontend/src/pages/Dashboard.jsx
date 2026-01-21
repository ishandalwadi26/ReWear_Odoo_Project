import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, ArrowRight, Heart } from 'lucide-react';
import LocomotiveScroll from 'locomotive-scroll';
import 'locomotive-scroll/dist/locomotive-scroll.css';

// Featured Items (Updated Logic later)
const featuredItems = [
    { id: 1, name: "Vintage Denim Jacket", size: "M", condition: "Good", points: 120, image: "https://images.unsplash.com/photo-1551537482-f2096a1eb1c9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 2, name: "Floral Summer Dress", size: "S", condition: "Like New", points: 150, image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 3, name: "Casual Linen Shirt", size: "L", condition: "Excellent", points: 90, image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
    { id: 4, name: "Graphic Tee", size: "L", condition: "Good", points: 50, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" },
];

const menCategories = [
    { name: "Outerwear", image: "https://images.unsplash.com/photo-1559551409-dadc959f76b8?auto=format&fit=crop&w=500&q=80" },
    { name: "T-Shirts", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=80" },
    { name: "Denim", image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?auto=format&fit=crop&w=500&q=80" },
    { name: "Shirts", image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=80" },
];

const womenCategories = [
    { name: "Dresses", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=80" },
    { name: "Tops", image: "https://images.unsplash.com/photo-1551163943-3f6a29e39454?auto=format&fit=crop&w=500&q=80" },
    { name: "Skirts", image: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=500&q=80" },
    { name: "Outerwear", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=80" },
];

const Dashboard = () => {
    const scrollRef = useRef(null);

    useEffect(() => {
        const scroll = new LocomotiveScroll({
            el: scrollRef.current,
            smooth: true,
            smartphone: {
                smooth: true
            },
            tablet: {
                smooth: true
            },
            multiplier: 1.2, // Adjust scrolling speed
            lerp: 0.1 // Linear interpolation - smoothness (0-1)
        });

        // Cleanup
        return () => {
            if (scroll) scroll.destroy();
        };
    }, []);

    return (
        <div ref={scrollRef} data-scroll-container className="min-h-screen bg-[#fdfdfc] text-[#1a1a1a]">

            {/* Hero Section */}
            <div data-scroll-section className="pt-28 pb-12 px-6 md:px-12 max-w-7xl mx-auto">
                {/* Search Bar */}
                <div className="relative mb-14 max-w-2xl mx-auto">
                    <input
                        type="text"
                        placeholder="Search for items, brands, or styles..."
                        className="w-full pl-12 pr-6 py-4 rounded-full bg-white border border-gray-200 focus:outline-none focus:border-[#1a1a1a] focus:ring-1 focus:ring-[#1a1a1a] shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all font-body"
                    />
                    <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                </div>

                {/* Hero Banner */}
                <div className="relative w-full h-[500px] md:h-[600px] bg-[#1a1a1a] rounded-3xl overflow-hidden mb-20 group shadow-2xl">
                    <img
                        src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1920&q=80"
                        alt="Hero"
                        className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-[1.5s]"
                    />
                    <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center p-6 bg-black/20">
                        <motion.h1
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                            className="font-heading text-5xl md:text-8xl font-black mb-6 tracking-tighter"
                        >
                            REWEAR.
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="text-xl md:text-2xl text-gray-100 mb-10 max-w-2xl tracking-wide font-light"
                        >
                            Circular fashion for the modern era.
                        </motion.p>
                        <div className="flex gap-4">
                            <button className="px-10 py-4 bg-white text-[#1a1a1a] rounded-full font-bold hover:bg-gray-100 transition-all uppercase tracking-widest text-xs">
                                Start Swapping
                            </button>
                            <button className="px-10 py-4 bg-transparent border border-white text-white rounded-full font-bold hover:bg-white/10 transition-all uppercase tracking-widest text-xs">
                                Browse Collection
                            </button>
                        </div>
                    </div>
                </div>

                {/* Categories Section - Men */}
                <div data-scroll-section className="mb-20">
                    <div className="flex justify-between items-end mb-10">
                        <h2 className="font-heading text-4xl font-bold tracking-tight">Men's Collection</h2>
                        <a href="#" className="text-xs font-bold uppercase tracking-widest underline decoration-1 underline-offset-4 hover:text-gray-600">View All</a>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {menCategories.map((cat, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -8 }}
                                className="group cursor-pointer"
                            >
                                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-gray-200 mb-4 relative shadow-md">
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                                    <div className="absolute bottom-4 left-4">
                                        <h3 className="font-heading text-white text-2xl font-bold drop-shadow-md">{cat.name}</h3>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Categories Section - Women */}
                <div data-scroll-section className="mb-24">
                    <div className="flex justify-between items-end mb-10">
                        <h2 className="font-heading text-4xl font-bold tracking-tight">Women's Collection</h2>
                        <a href="#" className="text-xs font-bold uppercase tracking-widest underline decoration-1 underline-offset-4 hover:text-gray-600">View All</a>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {womenCategories.map((cat, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -8 }}
                                className="group cursor-pointer"
                            >
                                <div className="aspect-[4/5] rounded-xl overflow-hidden bg-gray-200 mb-4 relative shadow-md">
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                                    <div className="absolute bottom-4 left-4">
                                        <h3 className="font-heading text-white text-2xl font-bold drop-shadow-md">{cat.name}</h3>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Product Listings / Featured Items */}
                <div data-scroll-section className="mb-12">
                    <div className="flex justify-between items-end mb-12">
                        <h2 className="font-heading text-4xl font-bold tracking-tight">Fresh Arrivals</h2>
                        <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest hover:gap-3 transition-all">
                            Browse All <ArrowRight size={14} />
                        </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                        {featuredItems.map((item) => (
                            <div key={item.id} className="group cursor-none-target">
                                <div className="relative aspect-[3/4] bg-gray-100 rounded-2xl overflow-hidden mb-5 shadow-sm hover:shadow-xl transition-shadow duration-300">
                                    <div className="absolute top-4 right-4 z-10">
                                        <button className="w-10 h-10 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-gray-400 hover:text-red-500 hover:scale-110 transition-all shadow-sm">
                                            <Heart size={18} />
                                        </button>
                                    </div>
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-2 group-hover:translate-y-0">
                                        <button className="w-full py-3 bg-white text-[#1a1a1a] text-xs font-bold uppercase tracking-widest rounded-xl shadow-lg hover:bg-black hover:text-white transition-colors">
                                            View Item
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-1">
                                    <h3 className="font-heading text-xl font-bold leading-tight">{item.name}</h3>
                                    <div className="flex justify-between items-center text-sm text-gray-500">
                                        <span>Size: {item.size} • {item.condition}</span>
                                        <span className="font-bold text-[#1a1a1a]">{item.points} pts</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;
