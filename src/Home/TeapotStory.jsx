import { useRef } from "react";
import { Info, X } from "lucide-react";
import { useLanguage } from "../Language";

export default function TeapotStory() {
  const { t } = useLanguage();
  const dialog = useRef(null);
  return (
    <>
      <button className="teapot-label" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        Utah Teapot · 1975 <Info size={15}/>
      </button>
      <dialog ref={dialog} className="teapot-story" aria-labelledby="story-title"
        onClick={event => { if (event.target === dialog.current) dialog.current.close(); }}>
        <div>
          <button aria-label={t("Close", "Fechar")} onClick={() => dialog.current.close()}><X size={20}/></button>
          <small>UTAH TEAPOT · 1975</small>
          <h2 id="story-title">{t("Why a teapot?", "Porquê um bule?")}</h2>
          <p>{t(
            "In 1975, Martin Newell modelled a teapot at the University of Utah. It became a benchmark for 3D graphics.",
            "Em 1975, Martin Newell criou na Universidade do Utah um modelo 3D de um bule que se tornou uma referência na computação gráfica."
          )}</p>
          <p>{t(
            "Its curves make subtle changes in light and reflections easy to spot. By keeping the shape the same, researchers could compare rendering algorithms and see which produced the most realistic image.",
            "As curvas do bule tornam visíveis pequenas diferenças na luz e nos reflexos. Ao manter a forma do objeto, os investigadores podiam comparar algoritmos e perceber qual produzia a imagem mais realista."
          )}</p>
          <a href="https://graphics.cs.utah.edu/teapot/" target="_blank" rel="noreferrer">
            {t("Explore the original at the University of Utah", "Ver o modelo original na Universidade do Utah")} ↗
          </a>
        </div>
      </dialog>
    </>
  );
}
