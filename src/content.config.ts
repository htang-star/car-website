import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { z } from "astro/zod";

// 每辆车是 src/content/cars/ 里的一个 .md 文件。
// Each car is one .md file in src/content/cars/. The build fails with a clear
// message if a required field is missing or has the wrong type.
const cars = defineCollection({
	loader: glob({ base: "./src/content/cars", pattern: "**/*.md" }),
	schema: z.object({
		title: z.string(), // 车型名称，例如 "2019 款 丰田 卡罗拉 1.2T"
		description: z.string(), // 一句话简介
		// 以下三项可暂时不填，页面会显示"待定"；填写时必须是数字
		price: z.number().optional(), // 售价，单位：万元
		year: z.number().int().optional(), // 上牌年份
		mileage: z.number().optional(), // 表显里程，单位：万公里
		transmission: z.string().optional(), // 变速箱，例如 "自动"
		fuel: z.string().optional(), // 燃料类型，例如 "汽油"
		color: z.string().optional(), // 车身颜色
		listedDate: z.coerce.date(), // 上架日期，例如 2026-11-01
		heroImage: z.string().optional(), // 图片路径，放在 public/ 下，例如 "/cars/corolla.jpg"
		sold: z.boolean().default(false), // 已售出时改为 true
	}),
});

export const collections = { cars };
