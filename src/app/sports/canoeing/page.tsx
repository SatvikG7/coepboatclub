import { SportDetailLayout } from "@/components/sport-detail-layout";

export default function Canoeing() {
    return (
        <SportDetailLayout
            title="Canoeing"
            imageSrc="/assets/sports/canoeing/canoeing_1.jpg"
            galleryHash="canoeing"
            fleet={[
                "C1 canoe – paddled by one",
                "C2 canoe – paddled by two",
                "C4 canoe – paddled by four",
            ]}
        >
            <p className="text-justify">
                Canoeing is an activity which involves paddling a canoe with a
                single-bladed paddle. In sprint canoeing, the paddler is in a
                standing position (lunge position). Hence, this sport tests the
                stability as well as power of the athlete.
            </p>
            <p className="text-justify">
                In various competitions, canoeing races are also of 200m, 500m
                or 1000m.
            </p>
        </SportDetailLayout>
    );
}
