const { askAI } = require("./aiService");

test("AI-аас mock хариу авах", async () => {
  const mockAIClient = { answer: jest.fn().mockResolvedValue("Mock хариулт") };
  const result = await askAI(mockAIClient, "REST API гэж юу вэ?");
  expect(result).toBe("Mock хариулт");
  expect(mockAIClient.answer).toHaveBeenCalledWith("REST API гэж юу вэ?");
});

test("Хоосон асуултыг AI руу илгээхгүй", async () => {
  const mockAIClient = { answer: jest.fn() };
  await expect(askAI(mockAIClient, "")).rejects.toThrow("Асуулт хоосон байна");
  expect(mockAIClient.answer).not.toHaveBeenCalled();
});
