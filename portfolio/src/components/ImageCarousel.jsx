import { useState } from 'react';

// Marcos de dispositivo: 'phone' (vertical, por defecto), 'kiosk' (pantalla táctil horizontal 5:3) o 'desktop' (ventana 16:10)
const frames = {
    phone: {
        wrapper: 'px-4 py-3 md:px-6',
        // Aspect ratio ~9:19.5 (típico móvil moderno). Ancho mayor para que no se vea cuadrado.
        // Responsive: más bajo en mobile para que quepa en el carousel horizontal
        screen: 'h-full max-h-[320px] w-[180px] rounded-[24px] border border-white/15 ring-4 ring-black/60 md:max-h-[460px] md:w-[230px] md:rounded-[28px] lg:max-h-[520px]',
    },
    kiosk: {
        wrapper: 'flex-col px-12 py-5 sm:px-14 md:px-10 md:py-6',
        screen: 'aspect-[5/3] w-full max-w-[460px] rounded-xl border-[7px] border-[#18181b] ring-1 ring-white/10 md:border-[9px]',
    },
    desktop: {
        wrapper: 'px-6 py-4 sm:px-10 md:px-8 md:py-6',
        screen: 'aspect-[16/10] w-full max-w-[460px] rounded-2xl border border-white/15 ring-4 ring-black/60',
    },
};

const ImageCarousel = ({ images, title, device = 'phone' }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    if (!images || images.length === 0) return null;
    const isKiosk = device === 'kiosk';
    const isPhone = device === 'phone' || !(device in frames);
    const frame = frames[device] || frames.phone;

    const go = (by) => (e) => {
        e.stopPropagation();
        setCurrentIndex((prev) => (prev + by + images.length) % images.length);
    };

    return (
        <div className="group/carousel relative h-full w-full select-none overflow-hidden">
            {/* Mockup del dispositivo */}
            <div className={`absolute inset-0 flex items-center justify-center ${frame.wrapper}`}>
                <div className={`relative overflow-hidden bg-black shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ${frame.screen}`}>
                    {isPhone && (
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

                    {isPhone && (
                        <div className="absolute bottom-1.5 left-1/2 z-30 h-1 w-10 -translate-x-1/2 rounded-full bg-white/30" />
                    )}
                </div>
                {isKiosk && <div className="h-3 w-24 rounded-b-md bg-[#18181b]" aria-hidden="true" />}
            </div>

            {images.length > 1 && (
                <>
                    <button
                        type="button"
                        onClick={go(-1)}
                        className="absolute left-2.5 top-1/2 z-40 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-edge bg-ink/80 text-paper backdrop-blur transition-all duration-300 [touch-action:manipulation] hover:border-accent hover:bg-accent hover:text-ink focus-visible:opacity-100 md:left-3 md:h-10 md:w-10 md:opacity-0 md:group-hover/carousel:opacity-100 md:group-focus-within/carousel:opacity-100"
                        aria-label="Imagen anterior"
                    >
                        <span aria-hidden="true">←</span>
                    </button>
                    <button
                        type="button"
                        onClick={go(1)}
                        className="absolute right-2.5 top-1/2 z-40 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-edge bg-ink/80 text-paper backdrop-blur transition-all duration-300 [touch-action:manipulation] hover:border-accent hover:bg-accent hover:text-ink focus-visible:opacity-100 md:right-3 md:h-10 md:w-10 md:opacity-0 md:group-hover/carousel:opacity-100 md:group-focus-within/carousel:opacity-100"
                        aria-label="Imagen siguiente"
                    >
                        <span aria-hidden="true">→</span>
                    </button>

                    <div className="absolute bottom-2 left-0 right-0 z-30 flex justify-center md:bottom-2.5">
                        {images.map((img, idx) => {
                            const active = idx === currentIndex;
                            return (
                                <button
                                    key={img}
                                    type="button"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        setCurrentIndex(idx);
                                    }}
                                    aria-label={`Ir a imagen ${idx + 1}`}
                                    aria-current={active ? 'true' : undefined}
                                    className="grid min-h-[24px] min-w-[24px] place-items-center [touch-action:manipulation]"
                                >
                                    <span
                                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                                            active ? 'w-5 bg-accent' : 'w-1.5 bg-white/25 hover:bg-white/50'
                                        }`}
                                    />
                                </button>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
};

export default ImageCarousel;
