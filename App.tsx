import React, { useState, useCallback, useEffect } from 'react';
import { PromptData, Gender, CameraAngle, LensType, Lighting, ArtisticStyle, AspectRatio, PromptMode, Theme } from './types';
import { generatePrompt, generateImage } from './services/geminiService';
import Header from './components/Header';
import SelectInput from './components/SelectInput';
import TextInput from './components/TextInput';
import TextArea from './components/TextArea';
import Button from './components/Button';
import GeneratedPrompt from './components/GeneratedPrompt';
import LoadingSpinner from './components/LoadingSpinner';
import GeneratedImage from './components/GeneratedImage';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [formData, setFormData] = useState<PromptData>({
    gender: Gender.Female,
    age: '24',
    ethnicity: 'Japanese',
    hairColor: 'Black',
    hairStyle: 'Long, straight',
    eyeColor: 'Brown',
    skinType: 'Clear skin',
    clothing: 'Casual, wearing a white t-shirt and blue jeans',
    extras: 'Standing in a busy Tokyo street, thoughtful expression.',
    cameraAngle: CameraAngle.EyeLevel,
    lensType: LensType.Prime50mm,
    lighting: Lighting.Neon,
    artisticStyle: ArtisticStyle.Cinematic,
    aspectRatio: AspectRatio.Square,
  });

  const getInitialTheme = (): Theme => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') as Theme;
      if (savedTheme && (savedTheme === Theme.Light || savedTheme === Theme.Dark)) {
        return savedTheme;
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? Theme.Dark : Theme.Light;
    }
    return Theme.Dark;
  };
  
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [promptMode, setPromptMode] = useState<PromptMode>(PromptMode.Guided);
  const [customPrompt, setCustomPrompt] = useState<string>('');
  const [lastUsedPrompt, setLastUsedPrompt] = useState<string>('');
  const [generatedPrompt, setGeneratedPrompt] = useState<string>('');
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  const toggleTheme = useCallback(() => {
    setTheme(prevTheme => prevTheme === Theme.Light ? Theme.Dark : Theme.Light);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === Theme.Dark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value as any }));
  }, []);
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setGeneratedPrompt('');
    setGeneratedImageUrl('');

    try {
      let promptToUse: string;

      if (promptMode === PromptMode.Guided) {
        setLoadingMessage('Generating creative prompt...');
        promptToUse = await generatePrompt(formData);
        setGeneratedPrompt(promptToUse);
      } else {
        promptToUse = customPrompt;
      }
      
      if (!promptToUse.trim()) {
        setError('Prompt cannot be empty.');
        setIsLoading(false);
        return;
      }
      
      setLastUsedPrompt(promptToUse);

      setLoadingMessage('Creating your image...');
      const imageUrl = await generateImage(promptToUse, formData.aspectRatio);
      setGeneratedImageUrl(imageUrl);

    } catch (err) {
      setError('An error occurred during generation. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };
  
  const handleRegenerate = async () => {
    if (!lastUsedPrompt) return;

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl('');

    try {
      setLoadingMessage('Re-creating your image...');
      const imageUrl = await generateImage(lastUsedPrompt, formData.aspectRatio);
      setGeneratedImageUrl(imageUrl);
    } catch (err) {
      setError('Failed to regenerate image. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
      setLoadingMessage('');
    }
  };

  const handleSaveImage = () => {
    if (!generatedImageUrl) return;
    const link = document.createElement('a');
    link.href = generatedImageUrl;
    link.download = 'realistic-portrait.jpeg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const ModeToggleButton: React.FC<{ mode: PromptMode; label: string }> = ({ mode, label }) => (
    <button
      onClick={() => setPromptMode(mode)}
      className={`flex-1 py-2 px-4 text-sm font-semibold rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-slate-200 dark:focus:ring-offset-slate-900 ${
        promptMode === mode ? 'bg-indigo-600 text-white' : 'bg-slate-300 dark:bg-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-400/50 dark:hover:bg-slate-600'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200 font-sans flex flex-col transition-colors duration-300 relative">
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] dark:bg-slate-950 dark:bg-[linear-gradient(to_right,#f0f0f00a_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f00a_1px,transparent_1px)]"></div>

      <Header theme={theme} toggleTheme={toggleTheme} />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto bg-white/60 dark:bg-slate-800/60 backdrop-blur-2xl rounded-2xl shadow-2xl p-6 md:p-10 border border-white/50 dark:border-slate-700/50">
          
          <div className="flex items-center justify-center bg-slate-200 dark:bg-slate-900 rounded-lg p-1 mb-6 max-w-sm mx-auto">
            <ModeToggleButton mode={PromptMode.Guided} label="Guided Prompt" />
            <ModeToggleButton mode={PromptMode.Custom} label="Custom Prompt" />
          </div>

          {promptMode === PromptMode.Guided ? (
             <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SelectInput
                  label="Gender"
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  options={Object.values(Gender)}
                />
                <TextInput
                  label="Age"
                  name="age"
                  type="number"
                  placeholder="e.g., 18, 24, etc..."
                  value={formData.age}
                  onChange={handleInputChange}
                />
              </div>
              <TextInput
                label="Ethnicity"
                name="ethnicity"
                type="text"
                placeholder="e.g., Japanese, Brazilian, Italian, etc."
                value={formData.ethnicity}
                onChange={handleInputChange}
              />

              <div className="space-y-6">
                  <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 -mb-2">Appearance Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <TextInput
                          label="Hair Color"
                          name="hairColor"
                          type="text"
                          placeholder="e.g., Blonde, Brunette, Black"
                          value={formData.hairColor}
                          onChange={handleInputChange}
                      />
                      <TextInput
                          label="Hair Style"
                          name="hairStyle"
                          type="text"
                          placeholder="e.g., Curly, Straight, Wavy"
                          value={formData.hairStyle}
                          onChange={handleInputChange}
                      />
                      <TextInput
                          label="Eye Color"
                          name="eyeColor"
                          type="text"
                          placeholder="e.g., Blue, Green, Brown"
                          value={formData.eyeColor}
                          onChange={handleInputChange}
                      />
                      <TextInput
                          label="Skin / Complexion"
                          name="skinType"
                          type="text"
                          placeholder="e.g., Fair, Freckled, Clear"
                          value={formData.skinType}
                          onChange={handleInputChange}
                      />
                  </div>
              </div>

              <TextInput
                label="Clothing Style"
                name="clothing"
                type="text"
                placeholder="e.g., Casual, Formal, Sporty, etc."
                value={formData.clothing}
                onChange={handleInputChange}
              />
              
              <div className="border-t border-slate-300 dark:border-slate-700 pt-6 space-y-6">
                   <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 -mb-2">Photographic Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <SelectInput
                          label="Artistic Style"
                          name="artisticStyle"
                          value={formData.artisticStyle}
                          onChange={handleInputChange}
                          options={Object.values(ArtisticStyle)}
                      />
                      <SelectInput
                          label="Lighting Conditions"
                          name="lighting"
                          value={formData.lighting}
                          onChange={handleInputChange}
                          options={Object.values(Lighting)}
                      />
                      <SelectInput
                          label="Camera Angle"
                          name="cameraAngle"
                          value={formData.cameraAngle}
                          onChange={handleInputChange}
                          options={Object.values(CameraAngle)}
                      />
                      <SelectInput
                          label="Lens Type"
                          name="lensType"
                          value={formData.lensType}
                          onChange={handleInputChange}
                          options={Object.values(LensType)}
                      />
                      <SelectInput
                          label="Aspect Ratio"
                          name="aspectRatio"
                          value={formData.aspectRatio}
                          onChange={handleInputChange}
                          options={Object.values(AspectRatio)}
                      />
                  </div>
              </div>

              <TextArea
                label="Additional Details"
                name="extras"
                placeholder="e.g., Accessories, Pose, Background Location, Time etc..."
                value={formData.extras}
                onChange={handleInputChange}
                rows={3}
              />
              <div className="pt-2">
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? loadingMessage : 'Create Content'}
                </Button>
              </div>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
                <TextArea
                  label="Your Custom Prompt"
                  name="customPrompt"
                  placeholder="e.g., A photorealistic portrait of an astronaut on Mars, detailed suit, red planet background, cinematic lighting..."
                  value={customPrompt}
                  onChange={(e) => setCustomPrompt(e.target.value)}
                  rows={5}
                />
                 <SelectInput
                    label="Aspect Ratio"
                    name="aspectRatio"
                    value={formData.aspectRatio}
                    onChange={handleInputChange}
                    options={Object.values(AspectRatio)}
                />
                 <div className="pt-2">
                    <Button type="submit" disabled={isLoading || !customPrompt.trim()}>
                        {isLoading ? loadingMessage : 'Generate Image'}
                    </Button>
                </div>
            </form>
          )}
        </div>
        
        {isLoading && <LoadingSpinner message={loadingMessage} />}

        {error && (
          <div className="max-w-3xl mx-auto mt-8 text-center bg-red-200 dark:bg-red-900/50 text-red-800 dark:text-red-300 p-4 rounded-lg border border-red-400 dark:border-red-700">
            {error}
          </div>
        )}
        
        <div className="space-y-8">
            {generatedPrompt && !isLoading && promptMode === PromptMode.Guided && (
              <GeneratedPrompt prompt={generatedPrompt} />
            )}

            {generatedImageUrl && !isLoading && (
              <GeneratedImage
                imageUrl={generatedImageUrl}
                onRegenerate={handleRegenerate}
                onSave={handleSaveImage}
                isLoading={isLoading}
              />
            )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;