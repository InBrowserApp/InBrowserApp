import { measure, type Measurements } from "@workspace/body-measurements"

export function calculate(input: Measurements, lang: string) {
  const data = measure(input, lang, { height: [50, 300], weight: [10, 700] })
  if (!data.metric) return { ...data, result: undefined }
  const { cm, kg } = data.metric
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3,
  })
  const mosteller = cm.times(kg).div(3600).sqrt()
  const duBois = cm.pow("0.725").times(kg.pow("0.425")).times("0.007184")
  return {
    ...data,
    result: {
      Mosteller: format.format(mosteller.toDecimalPlaces(3).toNumber()),
      "Du Bois": format.format(duBois.toDecimalPlaces(3).toNumber()),
    },
  }
}
