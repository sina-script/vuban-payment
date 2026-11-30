import * as z from "zod";

const paymentSchema = z.object({
  cardNumber: z
    .string({
      required_error: "The card number is required to proceed.",
    })
    .regex(/^\d+$/, "The card number must contain digits only.")
    .length(16, "The card number must be exactly 16 digits."),

  cvv2: z
    .string({
      required_error: "The cvv2 is required to proceed.",
    })
    .min(3, "CVV2 must be at least 3 digits.")
    .max(4, "CVV2 must be no more than 4 digits.")
    .regex(/^\d+$/, "CVV2 must contain digits only."),

  monthExpiration: z
    .string({
      required_error: "The month expiration is required to proceed.",
    })
    .length(2, "The month expiration must be exactly 2 digits.")
    .regex(/^\d+$/, "Month must contain digits only."),

  yearExpiration: z
    .string({
      required_error: "The year expiration is required to proceed.",
    })
    .length(2, "The year expiration must be exactly 2 digits.")
    .regex(/^\d+$/, "Year must contain digits only."),

  password: z
    .string({
      required_error: "The password is required to proceed.",
    })
    .min(4, "The password must be at least 4 characters long.")
    .max(8, "The password must be no more than 8 characters long.")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/,
      "Password must contain at least one lowercase letter, one uppercase letter, and one number.",
    ),

  captchaCode: z
    .string({
      required_error: "The captcha code is required to proceed.",
    })
    .length(4, "The captcha code must be exactly 4 characters."),
});

export default paymentSchema;
