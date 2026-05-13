export async function mockCharge(input: { amount: number; reference: string; userId: string }) {
  await new Promise((resolve) => setTimeout(resolve, 120));
  return {
    id: `mock_pay_${input.reference}`,
    status: "PAID" as const,
    amount: input.amount,
    provider: "NOX_MOCK_PAY",
    userId: input.userId
  };
}

