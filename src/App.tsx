import { useEffect, useState } from 'react';
import './App.css';
// import { EmotionExample } from './examples/EmotionExample';
// import { TailwindExample } from './examples/TailwindExample';

interface DataProps {
  id: number;
  name: string;
  language: string | null;
}

export default function App() {
  const [data, setData] = useState<DataProps[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filterLanguage, setFilterLanguage] = useState('');
  const [filterName, setFilterName] = useState('');

  const url = 'https://api.github.com/orgs/github/repos';

  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(url).then((res) => res.json());
        setData(response);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, []);

  console.log('[debug]: ' + url);

  const languages = data.map((d) => d.language);
  const listLanguage = [...new Set(languages)].filter((v) => v);
  const listFiltered = (
    filterLanguage === 'null'
      ? data.filter((d) => !d.language)
      : filterLanguage
      ? data.filter(
          (d) => d.language?.toLowerCase() === filterLanguage.toLowerCase()
        )
      : data
  ).filter((list) =>
    list.name.toLowerCase().includes(filterName.toLowerCase())
  );

  return (
    <div className="container mx-auto w-[700px]">
      <h1 className="my-4 text-2xl text-center">Lista reposotorios</h1>
      {isLoading && 'Loading...'}
      {data.length === 0 && !isLoading && 'Lista vazio'}

      <input
        className="w-80 h-10 bg-gray-300 my-4 block mx-auto"
        value={filterName}
        onChange={(e) => setFilterName(e.target.value.trim())}
      />
      <select
        className="w-80 h-10 bg-gray-300 my-4 block mx-auto"
        onChange={(e) => setFilterLanguage(e.target.value)}
      >
        {filterLanguage && <option value="">Limpar filto</option>}
        <option value={'null'}>Null</option>
        {listLanguage.map((language) => {
          return <option key={language}>{language} </option>;
        })}
      </select>
      <div className="grid grid-cols-3 gap-4 px-10">
        {listFiltered.map((d) => {
          return (
            <div
              key={d.id}
              className="shadow-md w-full h-20 flex flex-col items-center justify-between  gap-2 px-2 roundend hover:opacity-80 bg-gray-300 grid-span-1"
            >
              <p className="text-md font-semibold">{d.name}</p>
              <p>{d.language}</p>
            </div>
          );
        })}
      </div>
      {/* <TailwindExample /> */}
      {/* <EmotionExample /> */}
    </div>
  );
}
