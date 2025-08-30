import { useState, useEffect } from "react";

export default function useSearch() {
  const [operations, setOperations] = useState<Operation[]>([]);
  const [equipment, setEquipment] = useState<Equipment[]>([]);
  const [search, setSearch] = useState("");

  const initialOperations: Operation[] = [
    {
      content: "25-HTS-30-3A",
      start: new Date(2025, 8, 27, 18),
      end: new Date(2025, 9, 1),
      group: 1,
    },
    {
      content: "25-HTS-30-3B",
      start: new Date(2025, 8, 27, 18),
      end: new Date(2025, 9, 1),
      group: 2,
    },
    {
      content: "25-HTS-30-Dextrose",
      start: new Date(2025, 8, 28),
      end: new Date(2025, 9, 1),
      group: 4,
    },
    {
      content: "25-HTS-30",
      start: new Date(2025, 9, 1),
      end: new Date(2025, 9, 2),
      group: 3,
    },
    {
      content: "25-HTS-30",
      start: new Date(2025, 9, 2),
      end: new Date(2025, 9, 5),
      group: 6,
    },
    {
      content: "25-HTS-30",
      start: new Date(2025, 9, 2),
      end: new Date(2025, 9, 3),
      group: 7,
    },
    {
      content: "25-HTS-30",
      start: new Date(2025, 9, 3),
      end: new Date(2025, 9, 5),
      group: 8,
    },
    {
      content: "25-HTS-30",
      start: new Date(2025, 9, 3),
      end: new Date(2025, 9, 5),
      group: 9,
    },
  ];

  const initialEquipment: Equipment[] = [
    { id: 1, content: "V-3300A" },
    { id: 2, content: "V-3300B" },
    { id: 3, content: "V-3300C" },
    { id: 4, content: "V-3300D" },
    { id: 5, content: "V-3300E" },
    { id: 6, content: "V-3300F" },
    { id: 7, content: "Homogenizer" },
    { id: 8, content: "Ceramic" },
    { id: 9, content: "Ultrafilter" },
  ];

  useEffect(() => {
    setOperations(initialOperations);
    setEquipment(initialEquipment);
  }, []);

  useEffect(() => {
    // filter equipment by search string
    const filteredOperations = initialOperations.filter((item) => {
      return (
        item.content.toLowerCase().includes(search.toLowerCase()) ||
        item.group.toString().includes(search)
      );
    });

    // collect unique group IDs from filtered operations
    const filteredEquipmentIds = Array.from(
      new Set(filteredOperations.map((op) => op.group))
    );

    // filter equipment by those group IDs
    const filteredEquipment = initialEquipment.filter((eq) =>
      filteredEquipmentIds.includes(eq.id)
    );

    //Create options

    const options = {
      width: "100%",
      height: "300px",
      stack: false,
      showMajorLabels: true,
      showCurrentTime: true,
      zoomMin: 1000000,
      type: "background",
      format: {
        minorLabels: {
          minute: "h:mma",
          hour: "ha",
        },
      },
    };

    setOperations(filteredOperations);
    setEquipment(filteredEquipment);
  }, [search]);

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    setSearch(event.target.value);
  }

  return { operations, equipment, search, handleChange };
}
