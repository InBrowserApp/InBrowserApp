type PrintJob = {
  filamentUsed: number
  spoolPrice: number
  spoolWeight: number
  parts: number
  printHours: number
  electricity?: { power: number; rate: number }
  machineRate?: number
}

export function calculatePrintCost(job: PrintJob) {
  const filamentCost = (job.filamentUsed / job.spoolWeight) * job.spoolPrice
  let energyUsed: number | undefined
  let electricityCost: number | undefined
  if (job.electricity) {
    energyUsed = (job.electricity.power / 1_000) * job.printHours
    electricityCost = energyUsed * job.electricity.rate
  }
  const machineCost =
    job.machineRate === undefined ? undefined : job.machineRate * job.printHours
  const total = filamentCost + (electricityCost ?? 0) + (machineCost ?? 0)
  const perPart = total / job.parts
  const estimate = {
    total,
    perPart,
    filamentCost,
    electricityCost,
    machineCost,
    energyUsed,
  }
  return Object.values(estimate).every(
    (value) => value === undefined || Number.isFinite(value)
  )
    ? estimate
    : null
}
