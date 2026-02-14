
import { GiphyFetch } from "@giphy/js-fetch-api";

export class GiphyService {
  private static gf: GiphyFetch | null = null;

  static initialize(apiKey: string) {
    this.gf = new GiphyFetch(apiKey);
  }

  static async findRewardGif(categoryName: string) {
    if (!this.gf) throw new Error("Giphy SDK not initialized. Please enter an API Key.");

    try {
      // Use 'g' rating for kid-friendly results
      const { data: gifs } = await this.gf.search(categoryName, {
        sort: 'relevant',
        lang: 'en',
        limit: 25,
        rating: 'g'
      });

      if (gifs.length === 0) {
        throw new Error(`No magic GIFs found for ${categoryName}. Try something else!`);
      }

      // Pick a random GIF from the top results for variety
      const randomGif = gifs[Math.floor(Math.random() * Math.min(gifs.length, 10))];
      
      return {
        imageUrl: randomGif.images.original.url,
        title: randomGif.title,
        url: randomGif.url
      };
    } catch (error) {
      console.error("Giphy API Error:", error);
      throw error;
    }
  }
}
