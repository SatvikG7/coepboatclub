import { SportDetailLayout } from "@/components/sport-detail-layout";

export default function Kayaking() {
    return (
        <SportDetailLayout
            title="Kayaking"
            imageSrc="/assets/sports/kayaking/kayaking_1.jpg"
            galleryHash="kayaking"
            fleet={[
                "K1 kayak – paddled by one, with extreme stability and strength",
                "K2 kayak – paddled by two, with one as the powerhouse and the other as the stability center",
                "K4 kayak – the fastest, powered by four paddlers",
                "17 old kayaks",
                "10 racer kayaks",
            ]}
            secretary="Kayaking Secretary: Parth Yewale"
        >
            <p className="text-justify">
                COEP Kayaking is one of the sports activities on COEP Tech Boat
                Club that spans all year. In flat water kayaking, participants
                paddle a small, narrow boat called a kayak with a double-bladed
                paddle.
            </p>
            <p className="text-justify">
                Kayak Ballet is one of the performances in the COEP Regatta.
                Kayak Ballet is a breathtaking performance of sleek, streamlined
                kayaks gliding over the water. Coordination, Speed, Stamina and
                Stability are the pillars of Kayak Ballet. Old Kayaks are used
                for this show. Also, BoatClub has racer kayaks which are
                lightweight and faster than old kayaks. After learning racer
                kayaks, students participate in state and national-level
                competitions. COEP Tech Boat Club provides Olympic-class
                equipment; every COEPian can use this equipment. So whatever may
                be the motive, let it be learning a new sport, making new
                friends, participating in compilations or getting fit, kayaking
                fulfils it all!
            </p>
        </SportDetailLayout>
    );
}
