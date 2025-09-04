'use client';

import React, { useState, useEffect } from 'react';
import { Galleria } from 'primereact/galleria';
import './imgur.css';

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < breakpoint);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, [breakpoint]);

  return isMobile;
}

interface ImagenGaleria {
  itemImageSrc: string;
  thumbnailImageSrc: string;
  alt: string;
  title: string;
}

export default function ThumbnailDemo() {
  const [position] = useState<'bottom' | 'top' | 'left' | 'right'>('top');
  const [images, setImages] = useState<ImagenGaleria[]>([]);
  const isMobile = useIsMobile();

  const responsiveOptions = [
    { breakpoint: '991px', numVisible: 4 },
    { breakpoint: '767px', numVisible: 3 },
    { breakpoint: '575px', numVisible: 1 }
  ];

  useEffect(() => {
    fetch('/api/list')
      .then((res) => res.json())
      .then((data: string[]) => {
        const formatted = data.map((filename, index) => ({
          itemImageSrc: `/images/events/${encodeURIComponent(filename)}`,
          thumbnailImageSrc: `/images/events/${encodeURIComponent(filename)}`,
          alt: `Imagen ${index + 1}`,
          title: `Imagen ${index + 1}`
        }));
        setImages(formatted);
      })
      .catch((err) => console.error('Error al cargar imágenes:', err));
  }, []);

  const itemTemplate = (item: ImagenGaleria) => (
    <img src={item.itemImageSrc} alt={item.alt} style={{ width: '100%', display: 'block' }} />
  );

  const thumbnailTemplate = (item: ImagenGaleria) => (
    <img src={item.thumbnailImageSrc} alt={item.alt} style={{ width: '100%', display: 'block' }} />
  );

  if (isMobile) {
    return (
      <div className="space-y-1 px-1 scroll">
        {images.map((item, i) => (
          <div key={i} className="rounded-lg overflow-hidden shadow">
            <img src={item.itemImageSrc} alt={item.alt} className="w-full h-auto" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="card galeryPage">
      <Galleria
        className="custom-galleria"
        value={images}
        responsiveOptions={responsiveOptions}
        numVisible={4}
        item={itemTemplate}
        thumbnail={thumbnailTemplate}
        thumbnailsPosition={position}
        circular
        showThumbnails
      />
    </div>
  );
}