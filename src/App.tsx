import React, { useState } from 'react';
import { ScreenId } from './data/joodData';
import { MobileAppPrototype } from './components/MobileAppPrototype';

const NO_OP = () => {};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('splash');
  const [selectedOfferId, setSelectedOfferId] = useState<string>('caribou-coffee');

  return (
    <main className="flex min-h-[100dvh] w-full items-center justify-center bg-gradient-to-br from-[#DCEAFF] via-[#F9E8F3] to-[#FFEAD8] sm:p-4">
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
