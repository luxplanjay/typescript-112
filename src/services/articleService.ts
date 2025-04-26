import axios from "axios";
import { Article } from "../types/article";

interface ArticlesHttpResponse {
  hits: Article[];
  nbPages: number;
}

export const fetchArticles = async (
  newTopic: string
): Promise<ArticlesHttpResponse> => {
  const response = await axios.get<ArticlesHttpResponse>(
    `http://hn.algolia.com/api/v1/search?query=${newTopic}`
  );

  return response.data;
};
