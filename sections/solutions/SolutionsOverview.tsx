"use client";

import { useState } from "react";
import CategoryOverview from "@/sections/solutions/CategoryOverview";
import SolutionsDetails, {
  type SolutionsCategory,
} from "@/sections/solutions/SolutionsDetails";

export default function SolutionsOverview() {
  const [activeCategory, setActiveCategory] =
    useState<SolutionsCategory>("industry");

  return (
    <>
      <CategoryOverview
        activeCategory={activeCategory}
        onSelect={setActiveCategory}
      />
      <SolutionsDetails activeCategory={activeCategory} />
    </>
  );
}
