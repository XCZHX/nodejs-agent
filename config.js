import dotenv from 'dotenv';

// 加载开发环境变量
dotenv.config({
    path: '.env.development'
});

// 加载生产环境变量
// dotenv.config({
//     path: '.env.production'
// });

export const GLM_API_KEY = process.env.ZHIPUAI_API_KEY
export const BASE_URL = process.env.ZHIPUAI_API_URL
