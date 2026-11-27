export function processarPontosHeatmap(ocorrencias) {
  return ocorrencias
    .map(ocorrencia => {
      const lat = Number(ocorrencia.latitude);
      const lng = Number(ocorrencia.longitude);

      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return null;
      }

      const nivelNormalizado = String(ocorrencia.nivel || "")
        .trim()
        .toLowerCase();

      let intensidade = 0.25; // padrão visível para ocorrências sem nível definido (ex.: ações)

      if (ocorrencia.tipo === "acao") {
        intensidade = 0.25;
      } else if (nivelNormalizado === "baixo") {
        intensidade = 0.25;
      } else if (nivelNormalizado === "médio" || nivelNormalizado === "medio") {
        intensidade = 0.45;
      } else if (nivelNormalizado === "alto") {
        intensidade = 0.70;
      } else if (nivelNormalizado === "crítico" || nivelNormalizado === "critico") {
        intensidade = 1.0;
      }

      return [lat, lng, intensidade];
    })
    .filter(Boolean);
}

export const opcoesHeatmap = {
  radius: 45,
  blur: 35,
  maxZoom: 18,
  max: 1.0,
  minOpacity: 0.35,
  gradient: {
    0.00: "#43A047",
    0.25: "#F6FF75",
    0.45: "#FDD835",
    0.70: "#FB8C00",
    1.00: "#E53935"
  }
};
