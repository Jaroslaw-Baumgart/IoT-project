type ApiData = {
  axis_x: number;
  axis_y: number;
  r: number;
  g: number;
  b: number;
  reset: number;
};

export const sendToApi = async (data: ApiData): Promise<void> => {
  try {
    const response = await fetch("http://192.168.0.19/website/GetMatrix.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ FinalMatrix: data }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API Error: ${errorText}`);
    }
  } catch (error) {
    throw new Error(`Network Error: ${error}`);
  }
};
