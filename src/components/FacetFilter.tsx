"use client";
import CheckBox from "@/components/CheckBox";
import Dropdown from "./Dropdown"; // Use the generic dropdown
import { GlobeAltIcon } from "@heroicons/react/24/solid";
import { useState } from "react";
import { FacetFilterContentProps } from "@/types";
import DateInput from "./DateInput";

const FacetFilterContent = ({
  langList,
  filters,
  content,
}: FacetFilterContentProps) => {
  const [selectedLang, setSelectedLang] = useState<string>("all");

  return (
    <div>
      <h2 className="font-semibold mb-4">{content.facetContent.header}</h2>

      {filters.map((filter, index) => (
        <div key={index} className="mb-6">
          <h3 className="text-sm font-medium mb-2">{filter.title}</h3>

          {filter.type === "checkbox" && (
            <div className="space-y-1 text-sm">
              {filter.options.map((option, idx) => (
                <CheckBox key={idx} label={option} />
              ))}
            </div>
          )}

          {filter.type === "date" && (
            <div className="flex space-x-2">
              <DateInput />
              <DateInput />
            </div>
          )}

          {filter.type === "language" && (
            <Dropdown
              selected={selectedLang}
              setSelected={setSelectedLang}
              options={langList.map((lang) => ({ label: lang, value: lang }))}
              placeholder={content.dropdown.placeholder}
              icon={<GlobeAltIcon className="w-5 h-5" />}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default FacetFilterContent;
