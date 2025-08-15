import { translateText } from "../services/translate";

export const useTranslation = () => {
  const translate = async (text: string, targetLang: string) => {
    return await translateText(text, targetLang);
  };
  return { translate };
};
