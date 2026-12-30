import React, { useState } from 'react';
import { ScreenId } from './data/joodData';
import { MobileAppPrototype } from './components/MobileAppPrototype';

const NO_OP = () => {};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  const [selectedOfferId, setSelectedOfferId] = useState<string>('caribou-coffee');

  return (
    <main className="fixed inset-0 flex h-full w-full items-center justify-center overflow-hidden bg-[#EBF3FF] sm:static sm:min-h-[100dvh] sm:overflow-visible sm:bg-gradient-to-br sm:from-[#DCEAFF] sm:via-[#F9E8F3] sm:to-[#FFEAD8] sm:p-4">
      <MobileAppPrototype
        currentScreen={currentScreen}
        onNavigate={setCurrentScreen}
        selectedOfferId={selectedOfferId}
        onSelectOffer={setSelectedOfferId}
        pinMode={false}
        showPins={false}
        screenComments={[]}
        activeCommentId={null}
        onSelectComment={NO_OP}
        onCreatePinAt={NO_OP}
      />
    </main>
  );
}
