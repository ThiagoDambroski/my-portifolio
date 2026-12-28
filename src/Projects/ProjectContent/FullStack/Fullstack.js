import { useLanguage } from "../../../Language";
import Classes from "../Classes/Classes";
import Components from "../Components/Components";
import "../projectContent.css";

function Fullstack({ item }) {
  const { t } = useLanguage();
  return (
    <div>
      <Components item={item} />
      <h2 className="full-stack-type-title">{t("Back End methods", "Métodos do back-end")}</h2>
      <Classes item={item} lineNumber={2} />
    </div>
  );
}

export default Fullstack;
