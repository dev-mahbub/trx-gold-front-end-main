
import React, { useState, useCallback, useRef, useEffect } from "react";
import { useClickAway } from "react-use";
import useGlobalContext from "@/hooks/use-context";

interface Option {
  id: number;
  title: string;
}

interface NiceSelectProps {
  items: Option[];
  defaultCurrent?: number;
  placeholder?: string;
  className?: string;
  onChange: (item: any, name: string) => void;
  name: string;
}

const NiceSelect: React.FC<NiceSelectProps> = ({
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
      <span className="current">{current?.title || placeholder}</span>
      <ul className="list" role="menubar" onClick={(e) => e.stopPropagation()}>
        {items.map((item) => (
          <li
            key={item.id}
            data-value={item.id}
            className={`option ${item.id === current?.id ? "selected focus" : ""}`}
            role="menuitem"
            onClick={() => currentHandler(item)}
          >
            {item.title}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NiceSelect;

