
import React from "react";
import { RecipeDetail } from "@/types/todo";
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionTitleText,
  AccordionContent,
  AccordionContentText,
  AccordionIcon,
} from "@/components/ui/accordion";
import { Divider } from "@/components/ui/divider";
import IngredientList from "./IngredientList";
import { Text } from "react-native";
import { useAppTheme } from "../../_layout"; 

interface ReceipeAccordianProps {
  receipe: RecipeDetail;
}

export default function RecipeAccordion({ receipe }: ReceipeAccordianProps) {
  const { mode } = useAppTheme(); 

  return (
    <Accordion
      type="single"
      isCollapsible={true}
      isDisabled={false}
      className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm"
    >
      {/* Ingredients Item */}
      <AccordionItem value="ingredients" className="border-b border-slate-200 dark:border-slate-800">
        <AccordionHeader>
          <AccordionTrigger className="bg-slate-50 dark:bg-slate-800 p-4">
            <AccordionTitleText className="text-slate-800 dark:text-white font-bold">
              🛒 Ingredients
            </AccordionTitleText>
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionContent className="p-4 bg-white dark:bg-slate-900/50">
          <IngredientList receipe={receipe} />
        </AccordionContent>
      </AccordionItem>

      {/* Divider */}
      <Divider className="bg-border dark:bg-slate-800" />

      {/* Instructions Steps Item */}
      <AccordionItem value="steps">
        <AccordionHeader>
          <AccordionTrigger className="bg-slate-50 dark:bg-slate-800 p-4">
            <AccordionTitleText className="text-slate-800 dark:text-white font-bold">
              👨‍🍳 Instructions
            </AccordionTitleText>
          </AccordionTrigger>
        </AccordionHeader>
        <AccordionContent className="p-4 bg-white dark:bg-slate-900/50">
          <Text className="text-slate-600 dark:text-slate-300 leading-relaxed text-justify text-base">
            {receipe.strInstructions}
          </Text>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}