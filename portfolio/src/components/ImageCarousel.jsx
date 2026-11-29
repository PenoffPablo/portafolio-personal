import { useState } from 'react';

// Marcos de dispositivo: 'phone' (vertical, por defecto) o 'kiosk' (pantalla táctil horizontal 5:3, ej. Raspberry Pi 7")
const frames = {
    phone: {
        wrapper: 'px-6 py-3',
        screen: 'h-full max-h-[420px] w-[200px] rounded-[26px] border border-white/15 ring-4 ring-black/60',
    },
    kiosk: {
        wrapper: 'flex-col px-16 py-6 md:px-10',
        screen: 'aspect-[5/3] w-full max-w-[460px] rounded-xl border-[9px] border-[#18181b] ring-1 ring-white/10',
    },
};

const ImageCarousel = ({ images, title, device = 'phone' }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!images || images.length === 0) return null;
    const isKiosk = device === 'kiosk';
    const frame = frames[device] || frames.phone;

    const go = (by) => (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev + by + images.length) % images.length);
    };

    return (
        <div className="group/carousel relative h-full w-full select-none overflow-hidden">
            {/* Mockup del dispositivo — el de celular mantiene el tamaño de siempre para que las capturas encajen igual */}
            <div className={`absolute inset-0 flex items-center justify-center ${frame.wrapper}`}>
                <div className={`relative overflow-hidden bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ${frame.screen}`}>
                    {!isKiosk && (
                        <div className="absolute left-1/2 top-1.5 z-30 h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-neutral-800 ring-1 ring-neutral-700" />
                    )}

                    <div
                        className="flex h-full transition-transform duration-500 ease-[cubic-bezier(.2,.9,.2,1)]"
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                        {images.map((img, idx) => (
                            <div key={img} className="h-full w-full flex-shrink-0">
                                <img
                                    src={`/${img}`}
                                    alt={`${title} - captura ${idx + 1}`}
                                    className="h-full w-full object-cover object-top"
                                    loading="lazy"
                                    decoding="async"
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.alt = 'Imagen no disponible';
                                        e.target.classList.add('opacity-30');
                                    }}
                                />
                            </div>
                        ))}
                    </div>

                    {!isKiosk && (
                        <div className="absolute bottom-1.5 left-1/2 z-30 h-1 w-10 -translate-x-1/2 rounded-full bg-white/30" />
                    )}
                </div>
                {/* Soporte de la pantalla táctil */}
                {isKiosk && <div className="h-3 w-24 rounded-b-md bg-[#18181b]" aria-hidden="true" />}
            </div>

            {images.length > 1 && (
                <>
                    <button
                        onClick={go(-1)}
                        className="absolute left-3 top-1/2 z-40 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/70 text-paper backdrop-blur transition-all duration-300 hover:border-accent hover:bg-accent hover:text-ink md:opacity-0 md:group-hover/carousel:opacity-100"
                        aria-label="Imagen anterior"
                    >
                        ←
                    </button>
                    <button
                        onClick={go(1)}
                        className="absolute right-3 top-1/2 z-40 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-line bg-ink/70 text-paper backdrop-blur transition-all duration-300 hover:border-accent hover:bg-accent hover:text-ink md:opacity-0 md:group-hover/carousel:opacity-100"
                        aria-label="Imagen siguiente"
                    >
                        →
                    </button>

                    <div className="absolute bottom-3 left-0 right-0 z-30 flex justify-center gap-1.5">
                        {images.map((img, idx) => (
                            <button
                                key={img}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    setCurrentIndex(idx);
                                }}
                                aria-label={`Ir a imagen ${idx + 1}`}
                                className={`h-1.5 rounded-full transition-all duration-300 ${
                                    idx === currentIndex ? 'w-5 bg-accent' : 'w-1.5 bg-white/25 hover:bg-white/50'
                                }`}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default ImageCarousel;
