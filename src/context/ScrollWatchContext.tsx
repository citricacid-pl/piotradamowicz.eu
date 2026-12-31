import { createContext, useState, FC, ReactElement } from 'react';

export const ScrollWatchContext = createContext({
  scroll: 0,
  size: 0,
  percent: 100,
  setScroll: (scroll: number) => {},
  setSize: (size: number) => {},
});

const ScrollWatchContextProvider: FC<{ children: ReactElement }> = ({ children }) => {
  const [scroll, setScroll] = useState(0);
  const [size, setSize] = useState(0);
  // Derived during render, so a scroll step causes one render instead of two.
  const percent = size > 0 ? Math.max(0, (size - scroll) / size * 100) : 100;

  const value = {
    scroll,
    size,
    percent,
    setScroll,
    setSize,
  };

  return (
    <ScrollWatchContext.Provider value={value}>{children}</ScrollWatchContext.Provider>
  );
};
export default ScrollWatchContextProvider;
