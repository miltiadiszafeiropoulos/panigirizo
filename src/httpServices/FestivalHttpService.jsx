import { httpService } from "./HttpService";
import { AppConstants } from "../constants/AppConstants";

export const FestivalHttpService = {

  async getFestivals() {
    try {
      // const response = await httpService.get(`${AppConstants.GetFestivals()}`);
            const response = await httpService.get(`/festivals`); //for ngrok test

      return response.data;
    } catch (error) {
      console.error("Error during loading festivals:", error);
      throw error;
    }
  }
}