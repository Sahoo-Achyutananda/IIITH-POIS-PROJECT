import { buildPa0ConversionFlow } from './pa0/flow'

const conversionFlowRegistry = {
  pa0: buildPa0ConversionFlow,
  pa1: buildPa0ConversionFlow,
}

export function getConversionFlowBuilder(conversionId) {
  return conversionFlowRegistry[conversionId] || null
}
