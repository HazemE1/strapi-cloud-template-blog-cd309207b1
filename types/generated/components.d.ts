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

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'food.ingredients': FoodIngredients;
      'recepie.instructions': RecepieInstructions;
    }
  }
}
