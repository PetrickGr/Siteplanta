import React from 'react';
import { Section, VideoWrapper, BuyButton } from './Cover.styles';

export function Cover({ onBuyClick }) {
  return (
    <Section>
      <VideoWrapper>
        <video
          controls
          width="100%"
          aria-label="Vídeo de apresentação"
          style={{ borderRadius: 12 }}
        >
          <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" />
          Seu navegador não suporta o vídeo.
        </video>
      </VideoWrapper>
      <BuyButton onClick={onBuyClick} aria-label="Compre agora">
        Compre agora
      </BuyButton>
    </Section>
  );
}