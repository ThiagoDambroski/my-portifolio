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
            "In 1975, Martin Newell plotted points from a real teapot on graph paper at the University of Utah. He used 28 curved surfaces called Bézier patches to turn those points into a 3D model.",
            "Em 1975, na Universidade do Utah, Martin Newell marcou em papel milimétrico os pontos que definiam a forma de um bule real. Com esses pontos, criou um modelo 3D composto por 28 superfícies curvas de Bézier."
          )}</p>
          <p>{t(
            "Look through the handle, then follow the curve of the spout. A graphics program has to work out which surfaces hide others and how light falls across each curve. Researchers used the same teapot to compare different ways of solving those problems.",
            "Espreite pela abertura da asa e siga a curva do bico. Um programa de computação gráfica tem de calcular que superfícies ficam ocultas e como a luz incide em cada curva. Os investigadores usaram o mesmo bule para comparar diferentes soluções."
          )}</p>
          <p>{t(
            "I made this version elastic. Drag the wireframe and let go to see the mesh spring back.",
            "Nesta versão, dei elasticidade ao bule. Arraste a malha e solte-a para a ver recuperar a forma."
          )}</p>
          <a href="https://graphics.cs.utah.edu/teapot/" target="_blank" rel="noreferrer">
            {t("Explore the original at the University of Utah", "Ver o modelo original na Universidade do Utah")} ↗
          </a>
        </div>
      </dialog>
    </>
  );
}
