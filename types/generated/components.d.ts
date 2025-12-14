import type { Schema, Struct } from '@strapi/strapi';

export interface FoodIngredients extends Struct.ComponentSchema {
  collectionName: 'components_food_ingredients';
  info: {
    displayName: 'ingredients';
  };
  attributes: {
    ingredient: Schema.Attribute.Relation<
      'oneToOne',
      'api::ingredient.ingredient'
    >;
    quantity: Schema.Attribute.Decimal;
    unit: Schema.Attribute.String;
  };
}

export interface RecepieInstructions extends Struct.ComponentSchema {
  collectionName: 'components_recepie_instructions';
  info: {
    displayName: 'instructions';
  };
  attributes: {
    duration: Schema.Attribute.Decimal;
    instruction: Schema.Attribute.String;
  };
}

export interface RecepieNutrition extends Struct.ComponentSchema {
  collectionName: 'components_recepie_nutritions';
  info: {
    displayName: 'nutrition';
  };
  attributes: {
    calories: Schema.Attribute.Integer;
    carbohydrates: Schema.Attribute.Integer;
    fat: Schema.Attribute.Integer;
    fiber: Schema.Attribute.Integer;
    protein: Schema.Attribute.Integer;
    sugar: Schema.Attribute.Integer;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'food.ingredients': FoodIngredients;
      'recepie.instructions': RecepieInstructions;
      'recepie.nutrition': RecepieNutrition;
    }
  }
}
