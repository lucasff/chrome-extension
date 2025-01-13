import { Button } from '@extension/ui';
import { useStorage } from '@extension/shared';
import { exampleThemeStorage } from '@extension/storage';
import { useWppListener } from '@src/shared/useWppListener';

export default function App() {
  const theme = useStorage(exampleThemeStorage);

  useWppListener('webpack.full_ready', () => {
    const app = document.querySelector('#app')! as HTMLDivElement;
    app.style.maxHeight = '95vh';
    app.style.marginTop = '5vh';
  });

  return (
    <div className="fixed top-0 flex h-[5vh] w-screen items-center justify-between gap-2 bg-blue-100 px-2 py-1">
      <div className="flex gap-1 text-blue-500">
        Edit <strong className="text-blue-700">pages/content-ui/src/app.tsx</strong> and save to reload.
      </div>
      <Button theme={theme} onClick={exampleThemeStorage.toggle}>
        Toggle Theme
      </Button>
    </div>
  );
}
