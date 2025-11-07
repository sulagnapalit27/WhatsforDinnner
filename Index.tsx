import { useState } from 'react';
import { ChefHat } from 'lucide-react';
import { CustomSelect } from '@/components/CustomSelect';
import { RecipeGrid } from '@/components/RecipeGrid';
import { LoadingState } from '@/components/LoadingState';
import { EmptyState } from '@/components/EmptyState';
import { IngredientSearch } from '@/components/IngredientSearch';
import { FeatureHub } from '@/components/FeatureHub';
import { FlavorPairingVisualizer } from '@/components/FlavorPairingVisualizer';
import { FavoritesSection } from '@/components/FavoritesSection';
import { CulturalStories } from '@/components/CulturalStories';
import { useCategories, useAreas, useFusionRecipes } from '@/hooks/useRecipes';
import { Separator } from '@/components/ui/separator';

const Index = () => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedArea, setSelectedArea] = useState<string | null>(null);

  const { data: categories = [], isLoading: categoriesLoading } = useCategories();
  const { data: areas = [], isLoading: areasLoading } = useAreas();
  const { data: fusionRecipes = [], isLoading: recipesLoading } = useFusionRecipes(
    selectedCategory,
    selectedArea
  );

  const showResults = selectedCategory && selectedArea;
  const hasNoResults = showResults && !recipesLoading && fusionRecipes.length === 0;

  return (
    <div className="min-h-screen py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Feature Hub */}
        <FeatureHub />

        {/* Separator */}
        <div className="my-16 animate-in fade-in-50 duration-700">
          <Separator className="bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </div>

        {/* Fusion Recipe Finder */}
        <section id="fusion-finder" className="mb-16 scroll-mt-8">
          {/* Header */}
          <header className="text-center mb-12 animate-in fade-in-50 slide-in-from-top-4 duration-700">
          <div className="inline-flex items-center justify-center gap-3 mb-4">
            <div className="glass-elevated rounded-2xl p-4">
              <ChefHat className="w-12 h-12 text-primary" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent mb-4">
            What's For Dinner?
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover amazing fusion recipes by combining your favorite category and cuisine
          </p>
        </header>

          {/* Filter Controls */}
          <div className="glass-elevated rounded-3xl p-6 sm:p-8 mb-12 animate-in fade-in-50 slide-in-from-top-8 duration-700">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground block">
                Recipe Category
              </label>
              <CustomSelect
                placeholder="Select a category..."
                options={categories}
                value={selectedCategory}
                onValueChange={setSelectedCategory}
                isLoading={categoriesLoading}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground block">
                Cuisine / Area
              </label>
              <CustomSelect
                placeholder="Select a cuisine..."
                options={areas}
                value={selectedArea}
                onValueChange={setSelectedArea}
                isLoading={areasLoading}
              />
            </div>
            </div>
          </div>

          {/* Results */}
          {showResults && (
            <div className="mb-6 animate-in fade-in-50 duration-500">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Fusion Results
              </h2>
              <p className="text-muted-foreground">
                {recipesLoading ? (
                  'Finding your perfect fusion recipes...'
                ) : (
                  `Found ${fusionRecipes.length} ${selectedCategory} recipe${fusionRecipes.length !== 1 ? 's' : ''} from ${selectedArea} cuisine`
                )}
              </p>
            </div>
          )}

          {/* Content Area */}
          {recipesLoading && <LoadingState />}
          {hasNoResults && <EmptyState />}
          {showResults && !recipesLoading && fusionRecipes.length > 0 && (
            <RecipeGrid recipes={fusionRecipes} />
          )}

          {/* Initial State */}
          {!showResults && !recipesLoading && (
            <div className="text-center py-20 animate-in fade-in-50 zoom-in-95 duration-700">
              <p className="text-xl text-muted-foreground">
                Select a category and cuisine above to start your fusion recipe journey! 🍳
              </p>
            </div>
          )}
        </section>

        {/* Separator */}
        <div className="my-16 animate-in fade-in-50 duration-700">
          <Separator className="bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </div>

        {/* Cook With What You Have Feature */}
        <section id="ingredient-search" className="scroll-mt-8">
          <IngredientSearch />
        </section>

        {/* Separator */}
        <div className="my-16 animate-in fade-in-50 duration-700">
          <Separator className="bg-gradient-to-r from-transparent via-secondary/20 to-transparent" />
        </div>

        {/* Flavor Pairing Visualizer */}
        <FlavorPairingVisualizer />

        {/* Separator */}
        <div className="my-16 animate-in fade-in-50 duration-700">
          <Separator className="bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
        </div>

        {/* Favorites Section */}
        <FavoritesSection />

        {/* Separator */}
        <div className="my-16 animate-in fade-in-50 duration-700">
          <Separator className="bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
        </div>

        {/* Cultural Stories */}
        <CulturalStories />
      </div>
    </div>
  );
};

export default Index;
