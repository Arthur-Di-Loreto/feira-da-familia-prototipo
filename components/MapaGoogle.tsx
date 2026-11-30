"use client";

import { useState } from "react";
import { feira, mapsEmbedUrl } from "@/data/feira";
import { Icone } from "./Icone";

// B04: o mapa do Google (iframe de ~1 MB) só carrega quando a pessoa pede.
// O endereço e os botões "Traçar rota"/"Abrir no Google Maps" ficam visíveis.
export function MapaGoogle() {
  const [carregar, setCarregar] = useState(false);
  return (
    <div className="mapa-google">
      {carregar ? (
        <iframe
          title={`Mapa de localização da ${feira.nome} em ${feira.cidade} - ${feira.estado}`}
          src={mapsEmbedUrl}
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <button type="button" className="mapa-google-capa" onClick={() => setCarregar(true)}>
          <Icone nome="map" />
          <span>Ver o mapa aqui</span>
        </button>
      )}
    </div>
  );
}
