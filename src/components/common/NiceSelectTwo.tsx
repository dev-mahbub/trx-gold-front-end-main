import React, { useState, useCallback, useRef, useEffect } from "react";
import { useClickAway } from "react-use";
import useGlobalContext from "@/hooks/use-context";
import Image from 'next/image'; // Import Image from Next.js

interface Option {
  id: number;
  title: string;
  flag: string; // Add flag property
}

interface NiceSelectProps {
  items: Option[];
  defaultCurrent?: number;
  placeholder?: string;
  className?: string;
  onChange: (item: Option, name: string) => void;
  name: string;
}

const NiceSelectTwo: React.FC<NiceSelectProps> = ({
  items,
  defaultCurrent,
  placeholder,
  className,
  onChange,
  name,
}) => {
  const [open, setOpen] = useState(false);
  const { setNiceSelectData } = useGlobalContext();
  const [current, setCurrent] = useState<Option | undefined>(
    items.find(item => item.id === defaultCurrent) 
  );
  const ref = useRef<HTMLDivElement>(null);

  const onClose = useCallback(() => {
    setOpen(false);
  }, []);

  useClickAway(ref, onClose);

  const currentHandler = (item: Option) => {
    setCurrent(item);
    onChange(item, name);
    setNiceSelectData(item.title);
    onClose();
  };

  return (
    <div
      className={`nice-select ${className || ""} ${open ? "open" : ""}`}
      role="button"
      tabIndex={0}
      onClick={() => setOpen(prev => !prev)}
      ref={ref}
    >
      <span className="current">
        {current?.flag && (
          <Image 
          className="me-2"
            src={current.flag} // Use flag URL here
            alt={`${current.title} flag`} 
            width={20} 
            height={14} // Adjust size as needed
          />
        )}
        {current?.title || placeholder}
      </span>
      <ul className="list" role="menubar" onClick={(e) => e.stopPropagation()}>
        {items.map((item) => (
          <li
            key={item.id}
            data-value={item.id}
            className={`option ${item.id === current?.id ? "selected focus" : ""}`}
            role="menuitem"
            onClick={() => currentHandler(item)}
          >
            <Image 
            className="mr-5"
              src={item.flag} // Use flag URL for each option
              alt={`${item.title} flag`} 
              priority
              width={20} 
              height={14} 
            />
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NiceSelectTwo;
