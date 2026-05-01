import { useEffect, useState } from 'react';
import NewsTicker from '../components/NewsTicker';
import HeroSlider from '../components/HeroSlider';
import BurritoMenuCarousel from '../components/BurritoMenuCarousel';
import SummerCarousel from '../components/SummerCarousel';
import Disc from '../components/Disc';
import ReelCarousel from '../components/ReelCarousel';
import Kit from '../components/Kit';
import Locations from '../components/Locations';
import BannerLocation from '../components/BannerLocation';
import useVideoSource from './useVideoSource';
import Marquee from '../components/Marquee';
import TacoButton from '../components/TacoButton';
import ProK from '../components/ProK';
import DiscoverMenu from '../components/DiscoverMenu';

export default function Home() {
  const myHeroImages = [
    '/assets/taco-spread.jpg',
    '/assets/burrito-close-up.jpg',
    'https://example.com/images/churros.png' // External links work too
  ];

  const currentVideo = useVideoSource("/hero.mp4", "/hero-m.mp4");

  return (
    <>

      <HeroSlider
        images={false}
        video={currentVideo}
      />
      <NewsTicker />



      <DiscoverMenu/>

      <Disc />

      <SummerCarousel />

      <Kit />

      <ReelCarousel />

      <ProK/>

      <BannerLocation />



    </>
  );
}