import {create} from "zustand";
interface Snapshot{
    id:string;
    name:string;
    propertyCount:number;
    date?:string;

}
interface SnapshotState{
    snapshots:Snapshot[];
    deleteSnapshot:(id:string)=>void;
    addSnapshot:(snapshot:Snapshot)=>void;
    setSnapshot:(snapshot:Snapshot)=>void;  

}
export const useSnapshotStore = create<SnapshotState>((set)=>({
    snapshots: [
        { id: "1", name: "Snapshot Name", propertyCount: 1, date: "2023-10-01" },
        { id: "2", name: "Snapshot Name", propertyCount: 1, date: "2023-10-02" },
        { id: "3", name: "Snapshot Name", propertyCount: 1, date: "2023-10-03" },
    ],
    deleteSnapshot: (id) =>
        set((state) => ({
            snapshots: state.snapshots.filter((s) => s.id !== id),
        })),
    addSnapshot: (snapshot) =>
        set((state) => ({
            snapshots: [...state.snapshots, snapshot],
        })),
    setSnapshot: (snapshot) => set(() => ({ snapshots: [snapshot] })),
}))