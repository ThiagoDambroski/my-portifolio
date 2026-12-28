import { useLanguage } from "../../../Language";
function Table({ data, dataType }) {
  const { t } = useLanguage();
  const headers =
    dataType === "methods"
      ? [t("Method", "Método"), "URL", t("Description", "Descrição")]
      : [t("Type", "Tipo"), t("Property Name", "Propriedade"), t("Description", "Descrição")];

  return (
    <table>
      <thead>
        <tr>
          {headers.map((header) => (
            <th key={header}>{header}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <tr key={`${dataType}-${index}`}>
            <td>{dataType === "methods" ? item.method : item.type}</td>
            <td>
              {dataType === "methods" ? item.URL : item.propertieName}
            </td>
            <td>{item.description}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Table;
