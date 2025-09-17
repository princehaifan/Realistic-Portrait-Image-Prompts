export enum Gender {
  Male = "Male",
  Female = "Female",
  Other = "Other"
}

export enum CameraAngle {
  EyeLevel = "Eye-Level",
  LowAngle = "Low Angle",
  HighAngle = "High Angle",
  DutchAngle = "Dutch Angle",
  CloseUp = "Close-Up",
  MediumShot = "Medium Shot",
  FullShot = "Full Shot"
}

export enum LensType {
  Prime50mm = "50mm Prime Lens",
  WideAngle24mm = "24mm Wide-Angle",
  Telephoto85mm = "85mm Telephoto",
  Macro = "Macro Lens"
}

export enum Lighting {
  GoldenHour = "Golden Hour",
  Studio = "Studio Lighting",
  Natural = "Natural Light",
  Neon = "Neon Lights",
  Rembrandt = "Rembrandt Lighting",
  LowKey = "Low-Key Lighting"
}

export enum ArtisticStyle {
  Photorealistic = "Photorealistic",
  Cinematic = "Cinematic",
  Fashion = "Fashion Photography",
  Vintage = "Vintage Film",
  Dramatic = "Dramatic",
  StreetPhotography = "Street Photography",
  BlackAndWhite = "Black and White",
  Surreal = "Surreal",
  Abstract = "Abstract"
}

export enum AspectRatio {
  Square = "1:1",
  Landscape = "16:9",
  Portrait = "9:16"
}

export enum PromptMode {
  Guided = "Guided",
  Custom = "Custom",
}

export enum Theme {
  Light = "light",
  Dark = "dark",
}

export interface PromptData {
  gender: Gender;
  age: string;
  ethnicity: string;
  hairColor: string;
  hairStyle: string;
  eyeColor: string;
  skinType: string;
  clothing: string;
  extras: string;
  cameraAngle: CameraAngle;
  lensType: LensType;
  lighting: Lighting;
  artisticStyle: ArtisticStyle;
  aspectRatio: AspectRatio;
}