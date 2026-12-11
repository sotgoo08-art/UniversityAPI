const { registerStudent } = require("./courseService");

describe("registerStudent", () => {
  test("Нээлттэй хичээлд оюутан бүртгэх", async () => {
    const mockRepository = {
      findById: jest.fn().mockResolvedValue({ id: "course01", status: "open" }),
      addStudent: jest.fn().mockResolvedValue(true)
    };
    const result = await registerStudent(mockRepository, "course01", "student01");
    expect(result.success).toBe(true);
    expect(mockRepository.addStudent).toHaveBeenCalledWith("course01", "student01");
  });

  test("Хичээл олдохгүй бол алдаа буцаана", async () => {
    const mockRepository = {
      findById: jest.fn().mockResolvedValue(null),
      addStudent: jest.fn()
    };
    await expect(registerStudent(mockRepository, "course99", "student01"))
      .rejects.toThrow("Хичээл олдсонгүй");
  });

  test("Бүртгэл хаалттай бол addStudent дуудагдахгүй", async () => {
    const mockRepository = {
      findById: jest.fn().mockResolvedValue({ id: "course01", status: "closed" }),
      addStudent: jest.fn()
    };
    await expect(registerStudent(mockRepository, "course01", "student01"))
      .rejects.toThrow("Бүртгэл хаагдсан байна");
    expect(mockRepository.addStudent).not.toHaveBeenCalled();
  });
});
