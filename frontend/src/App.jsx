import { useState } from 'react';
import './index.css';

function Navbar() {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <nav className="glass-card mb-8 px-6 py-4 animate-fade-in flex justify-between items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-xl sticky top-4 z-50">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => scrollToSection('home')}>
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-400 to-purple-500 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                    C
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-primary-200 via-white to-purple-200 bg-clip-text text-transparent">
                    ClearCut
                </span>
            </div>
            <div className="hidden md:flex gap-6 text-sm text-gray-300 font-medium">
                <button onClick={() => scrollToSection('home')} className="hover:text-primary-300 transition-colors">Home</button>
                <button onClick={() => scrollToSection('features')} className="hover:text-primary-300 transition-colors">Features</button>
                <button onClick={() => scrollToSection('about')} className="hover:text-primary-300 transition-colors">About</button>
            </div>
            <button onClick={() => scrollToSection('home')} className="hidden sm:block px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-semibold transition-all border border-white/20">
                Get Started
            </button>
        </nav>
    );
}

function FeaturesSection() {
    const features = [
        {
            icon: '⚡',
            title: 'Instant Processing',
            description: 'Remove backgrounds in seconds using advanced AI technology. No manual selection needed.'
        },
        {
            icon: '🎯',
            title: 'Pixel Perfect Accuracy',
            description: 'Handles complex edges like hair and fur with professional precision for clean cutouts.'
        },
        {
            icon: '🎨',
            title: 'Creative Freedom',
            description: 'Replace backgrounds with solid colors or keep them transparent for versatile design use.'
        },
        {
            icon: '🔒',
            title: 'Secure & Private',
            description: 'Your images are processed securely and automatically deleted after processing.'
        }
    ];

    return (
        <div id="features" className="py-20 animate-slide-up">
            <h2 className="text-3xl font-bold text-center mb-12 bg-gradient-to-r from-blue-300 to-purple-300 bg-clip-text text-transparent">
                Why Choose ClearCut?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {features.map((feature, index) => (
                    <div key={index} className="glass-card p-6 hover:scale-105 transition-transform duration-300">
                        <div className="text-4xl mb-4 bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto">
                            {feature.icon}
                        </div>
                        <h3 className="text-lg font-semibold mb-2 text-center text-white">{feature.title}</h3>
                        <p className="text-sm text-gray-400 text-center leading-relaxed">{feature.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

function AboutSection() {
    return (
        <div id="about" className="py-20 animate-slide-up">
            <div className="glass-card p-8 md:p-12">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-transparent">
                            About ClearCut
                        </h2>
                        <div className="space-y-4 text-gray-300 leading-relaxed">
                            <p>
                                In today's digital world, visual content is king. Whether you're an e-commerce seller displaying products, a content creator designing thumbnails, or a developer building apps, clean images are essential.
                            </p>
                            <p>
                                <strong>The Problem:</strong> Removing backgrounds manually is tedious, time-consuming, and requires expensive software or skilled design knowledge.
                            </p>
                            <p>
                                <strong>The Solution:</strong> ClearCut democratizes professional image editing. We leverage cutting-edge AI to automate this process, turning hours of work into seconds. Our mission is to empower everyone to create professional-grade visuals effortlessly.
                            </p>
                        </div>
                        <div className="pt-4 flex gap-4">
                            <div className="bg-white/5 rounded-lg p-4 border border-white/10 text-center flex-1">
                                <div className="text-2xl font-bold text-primary-400">100%</div>
                                <div className="text-xs text-gray-400">Automated</div>
                            </div>
                            <div className="bg-white/5 rounded-lg p-4 border border-white/10 text-center flex-1">
                                <div className="text-2xl font-bold text-purple-400">0s</div>
                                <div className="text-xs text-gray-400">Learning Curve</div>
                            </div>
                        </div>
                    </div>
                    <div className="relative h-full min-h-[300px] bg-gradient-to-br from-primary-900/50 to-purple-900/50 rounded-2xl border border-white/10 flex items-center justify-center overflow-hidden group">
                        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1621600411688-4be93cd68504?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-700"></div>
                        <div className="relative z-10 text-center p-6">
                            <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-2xl mx-auto mb-4 flex items-center justify-center border border-white/20 shadow-xl">
                                <span className="text-4xl">✨</span>
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">Empowering Creativity</h3>
                            <p className="text-gray-300 text-sm">Focus on your vision, not the pixels.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

function Footer() {
    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <footer className="mt-16 border-t border-white/10 pt-10 pb-6 animate-fade-in bg-black/20 backdrop-blur-lg -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid md:grid-cols-4 gap-8 mb-8 text-sm">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <div className="w-6 h-6 rounded bg-gradient-to-br from-primary-400 to-purple-500 flex items-center justify-center text-white font-bold text-xs">
                                C
                            </div>
                            <span className="font-bold text-lg text-white">ClearCut</span>
                        </div>
                        <p className="text-gray-400 leading-relaxed">
                            Simplifying visual workflows with AI-powered background removal. Built for speed, quality, and ease of use.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Product</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><button onClick={() => scrollToSection('features')} className="hover:text-primary-300 transition-colors text-left">Features</button></li>
                            <li><button onClick={() => scrollToSection('about')} className="hover:text-primary-300 transition-colors text-left">Use Cases</button></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Resources</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><button onClick={() => scrollToSection('about')} className="hover:text-primary-300 transition-colors text-left">Our Mission</button></li>
                            <li><a href="#" className="hover:text-primary-300 transition-colors">Documentation</a></li>
                            <li><a href="#" className="hover:text-primary-300 transition-colors">Privacy Policy</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold text-white mb-4">Connect</h4>
                        <ul className="space-y-2 text-gray-400">
                            <li><a href="#" className="hover:text-primary-300 transition-colors">Twitter</a></li>
                            <li><a href="#" className="hover:text-primary-300 transition-colors">GitHub</a></li>
                            <li><a href="#" className="hover:text-primary-300 transition-colors">LinkedIn</a></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} ClearCut AI. All rights reserved.</p>
                    <div className="flex gap-4">
                        <span>Made with ❤️ for Creators</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

function App() {
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [processedImage, setProcessedImage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [backgroundColor, setBackgroundColor] = useState('#ffffff');
    const [showColorPicker, setShowColorPicker] = useState(false);

    const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    const handleImageSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            if (file.size > 10 * 1024 * 1024) {
                setError('File size must be less than 10MB');
                return;
            }

            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            setProcessedImage(null);
            setError(null);
        }
    };

    const handleRemoveBackground = async () => {
        if (!selectedImage) {
            setError('Please select an image first');
            return;
        }

        setLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append('image', selectedImage);

        try {
            const response = await fetch(`${API_URL}/api/remove-bg`, {
                method: 'POST',
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Failed to remove background');
            }

            const blob = await response.blob();
            const imageUrl = URL.createObjectURL(blob);
            setProcessedImage(imageUrl);
            setShowColorPicker(true);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = () => {
        if (!processedImage) return;

        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        const img = new Image();

        img.onload = () => {
            canvas.width = img.width;
            canvas.height = img.height;

            // Fill background color if not transparent
            if (backgroundColor !== 'transparent') {
                ctx.fillStyle = backgroundColor;
                ctx.fillRect(0, 0, canvas.width, canvas.height);
            }

            ctx.drawImage(img, 0, 0);

            canvas.toBlob((blob) => {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `clearcut-${Date.now()}.png`;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            }, 'image/png');
        };

        img.src = processedImage;
    };

    const handleReset = () => {
        setSelectedImage(null);
        setPreviewUrl(null);
        setProcessedImage(null);
        setError(null);
        setBackgroundColor('#ffffff');
        setShowColorPicker(false);
    };

    const predefinedColors = [
        { name: 'Transparent', value: 'transparent' },
        { name: 'White', value: '#ffffff' },
        { name: 'Black', value: '#000000' },
        { name: 'Red', value: '#ef4444' },
        { name: 'Blue', value: '#3b82f6' },
        { name: 'Green', value: '#10b981' },
        { name: 'Purple', value: '#a855f7' },
        { name: 'Yellow', value: '#fbbf24' },
    ];

    return (
        <div className="min-h-screen flex flex-col">
            <div className="flex-grow py-8 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <Navbar />

                    <div id="home" className="pt-8">
                        {/* Header */}
                        <div className="text-center mb-12 animate-fade-in relative z-10">
                            <h1 className="text-5xl sm:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-400 via-purple-400 to-pink-400 bg-clip-text text-transparent drop-shadow-lg">
                                ClearCut
                            </h1>
                            <p className="text-xl sm:text-2xl text-gray-200 font-light max-w-2xl mx-auto leading-relaxed">
                                The Professional AI Background Remediation Tool
                            </p>
                            <div className="mt-8 flex justify-center gap-4">
                                <span className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-sm text-gray-300">
                                    ⚡ Automatic
                                </span>
                                <span className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-sm text-gray-300">
                                    🎯 Precise
                                </span>
                                <span className="px-4 py-2 bg-white/5 rounded-full border border-white/10 text-sm text-gray-300">
                                    💎 Free 50 Calls
                                </span>
                            </div>
                        </div>

                        {/* Main Editor Component */}
                        <div className="glass-card p-8 mb-16 animate-slide-up shadow-2xl relative z-10">
                            {/* Upload Section */}
                            {!previewUrl && (
                                <div className="text-center">
                                    <div className="border-4 border-dashed border-white/30 rounded-2xl p-12 hover:border-primary-500 transition-all duration-300 bg-black/20 group">
                                        <div className="transform group-hover:scale-110 transition-transform duration-300">
                                            <svg
                                                className="mx-auto h-24 w-24 text-gray-400 mb-6"
                                                stroke="currentColor"
                                                fill="none"
                                                viewBox="0 0 48 48"
                                                aria-hidden="true"
                                            >
                                                <path
                                                    d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                                                    strokeWidth={1.5}
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>
                                        </div>
                                        <label
                                            htmlFor="file-upload"
                                            className="cursor-pointer inline-block"
                                        >
                                            <span className="btn-primary inline-block text-lg px-8 py-3 shadow-primary-500/25">
                                                Choose Image
                                            </span>
                                            <input
                                                id="file-upload"
                                                name="file-upload"
                                                type="file"
                                                className="sr-only"
                                                accept="image/jpeg,image/png,image/webp"
                                                onChange={handleImageSelect}
                                            />
                                        </label>
                                        <p className="mt-6 text-sm text-gray-400">
                                            Supports PNG, JPG, WebP up to 10MB
                                        </p>
                                    </div>
                                </div>
                            )}

                            {/* Preview Section */}
                            {previewUrl && (
                                <div className="space-y-8">
                                    <div className="grid md:grid-cols-2 gap-8">
                                        {/* Original Image */}
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center px-2">
                                                <h3 className="text-lg font-semibold text-white/90">Original</h3>
                                                <span className="text-xs text-gray-400 bg-white/10 px-2 py-1 rounded">Sources</span>
                                            </div>
                                            <div className="relative aspect-square bg-black/20 rounded-xl overflow-hidden border border-white/10 shadow-inner">
                                                <img
                                                    src={previewUrl}
                                                    alt="Original"
                                                    className="w-full h-full object-contain p-4"
                                                />
                                            </div>
                                        </div>

                                        {/* Processed Image */}
                                        <div className="space-y-4">
                                            <div className="flex justify-between items-center px-2">
                                                <h3 className="text-lg font-semibold text-white/90">
                                                    {processedImage ? 'Result' : 'Preview'}
                                                </h3>
                                                {processedImage && (
                                                    <span className="text-xs text-green-400 bg-green-500/10 px-2 py-1 rounded border border-green-500/20">Ready</span>
                                                )}
                                            </div>
                                            <div
                                                className="relative aspect-square rounded-xl overflow-hidden border border-white/10 shadow-inner"
                                                style={{
                                                    backgroundColor:
                                                        processedImage && backgroundColor !== 'transparent'
                                                            ? backgroundColor
                                                            : 'transparent',
                                                    backgroundImage:
                                                        processedImage && backgroundColor === 'transparent'
                                                            ? 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)'
                                                            : 'none',
                                                    backgroundSize: '20px 20px',
                                                    backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
                                                }}
                                            >
                                                {processedImage ? (
                                                    <img
                                                        src={processedImage}
                                                        alt="Processed"
                                                        className="w-full h-full object-contain p-4 transition-all duration-500 animate-fade-in"
                                                    />
                                                ) : (
                                                    <div className="flex flex-col items-center justify-center h-full bg-black/20">
                                                        <div className="text-gray-500 text-sm">Image will appear here</div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Background Color Picker */}
                                    {showColorPicker && processedImage && (
                                        <div className="space-y-4 animate-fade-in bg-white/5 p-6 rounded-xl border border-white/10">
                                            <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-2">
                                                Background Color
                                            </h3>
                                            <div className="flex flex-wrap gap-3">
                                                {predefinedColors.map((color) => (
                                                    <button
                                                        key={color.value}
                                                        onClick={() => setBackgroundColor(color.value)}
                                                        className={`group relative w-10 h-10 rounded-lg border-2 transition-all duration-200 overflow-hidden ${backgroundColor === color.value
                                                            ? 'border-primary-500 scale-110 shadow-lg shadow-primary-500/20'
                                                            : 'border-white/20 hover:border-white/50 hover:scale-105'
                                                            }`}
                                                        title={color.name}
                                                    >
                                                        <div
                                                            className="w-full h-full"
                                                            style={{
                                                                backgroundColor:
                                                                    color.value === 'transparent'
                                                                        ? '#fff'
                                                                        : color.value,
                                                                backgroundImage:
                                                                    color.value === 'transparent'
                                                                        ? 'linear-gradient(45deg, #ccc 25%, transparent 25%), linear-gradient(-45deg, #ccc 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #ccc 75%), linear-gradient(-45deg, transparent 75%, #ccc 75%)'
                                                                        : 'none',
                                                                backgroundSize: '8px 8px',
                                                            }}
                                                        />
                                                    </button>
                                                ))}
                                                <div className="relative group">
                                                    <input
                                                        type="color"
                                                        value={backgroundColor === 'transparent' ? '#ffffff' : backgroundColor}
                                                        onChange={(e) => setBackgroundColor(e.target.value)}
                                                        className="w-10 h-10 rounded-lg cursor-pointer border-0 p-0 overflow-hidden"
                                                    />
                                                    <div className="absolute inset-0 rounded-lg border-2 border-white/20 pointer-events-none group-hover:border-white/50 transition-colors"></div>
                                                </div>
                                            </div>
                                        </div>
                                    )}

                                    {/* Action Buttons */}
                                    <div className="flex flex-wrap gap-4 justify-center pt-4 border-t border-white/10">
                                        {!processedImage && (
                                            <button
                                                onClick={handleRemoveBackground}
                                                disabled={loading}
                                                className="btn-primary w-full sm:w-auto min-w-[200px]"
                                            >
                                                {loading ? (
                                                    <span className="flex items-center justify-center gap-2">
                                                        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                                        </svg>
                                                        Processing...
                                                    </span>
                                                ) : (
                                                    'Remove Background'
                                                )}
                                            </button>
                                        )}

                                        {processedImage && (
                                            <>
                                                <button onClick={handleDownload} className="btn-primary flex items-center gap-2">
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                                    </svg>
                                                    Download HD PNG
                                                </button>
                                                <button onClick={handleReset} className="btn-secondary">
                                                    Process New Image
                                                </button>
                                            </>
                                        )}

                                        {!processedImage && (
                                            <button onClick={handleReset} className="btn-secondary">
                                                Cancel
                                            </button>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Error Message */}
                            {error && (
                                <div className="mt-6 p-4 bg-red-500/20 border border-red-500/50 rounded-xl animate-fade-in flex items-center gap-3">
                                    <span className="text-2xl">⚠️</span>
                                    <p className="text-red-200">{error}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    <FeaturesSection />
                    <AboutSection />

                </div>
            </div>
        </div>
    );
}

export default App;
