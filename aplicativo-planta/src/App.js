import React, { useRef } from 'react';
import { Cover } from './components/Cover/Cover';
import { FormSection } from './components/FormSection/FormSection';

function App() {
  const formRef = useRef(null);

  const scrollToForm = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Cover onBuyClick={scrollToForm} />
      <div ref={formRef}>
        <FormSection />
      </div>
    </>
  );
}

export default App;