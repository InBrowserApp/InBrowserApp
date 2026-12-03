import type { FeedFiles } from "./core/feed"

export const sample: FeedFiles = {
  "routes.txt": `route_id,route_short_name,route_long_name,route_color
R1,1,Waterfront – Seattle Center,087F8C
R2,2,Pike Place – Capitol Hill,9B458B
R3,3,Downtown Night Loop,B5581A`,
  "stops.txt": `stop_id,stop_name,stop_lat,stop_lon
S1,Pier 50,47.6019,-122.3377
S2,Seattle Aquarium,47.6075,-122.3431
S3,Olympic Sculpture Park,47.6165,-122.3550
S4,Seattle Center,47.6215,-122.3506
S5,Pike Place Market,47.6093,-122.3419
S6,Westlake,47.6115,-122.3372
S7,Convention Center,47.6120,-122.3327
S8,Capitol Hill Station,47.6190,-122.3207`,
  "trips.txt": `route_id,service_id,trip_id,trip_headsign,shape_id
R1,daily,R1-0800,Seattle Center,north
R1,daily,R1-0830,Pier 50,south
R1,daily,R1-0900,Seattle Center,north
R2,weekday,R2-0815,Capitol Hill Station,
R2,weekday,R2-0845,Pike Place Market,
R3,daily,R3-2500,Pier 50,`,
  "stop_times.txt": `trip_id,arrival_time,departure_time,stop_id,stop_sequence
R1-0800,08:00:00,08:00:00,S1,1
R1-0800,08:05:00,08:06:00,S2,2
R1-0800,08:12:00,08:13:00,S3,3
R1-0800,08:18:00,08:18:00,S4,4
R1-0830,08:30:00,08:30:00,S4,1
R1-0830,08:35:00,08:36:00,S3,2
R1-0830,08:42:00,08:43:00,S2,3
R1-0830,08:48:00,08:48:00,S1,4
R1-0900,09:00:00,09:00:00,S1,1
R1-0900,09:05:00,09:06:00,S2,2
R1-0900,09:12:00,09:13:00,S3,3
R1-0900,09:18:00,09:18:00,S4,4
R2-0815,08:15:00,08:15:00,S5,1
R2-0815,08:19:00,08:20:00,S6,2
R2-0815,08:23:00,08:24:00,S7,3
R2-0815,08:32:00,08:32:00,S8,4
R2-0845,08:45:00,08:45:00,S8,1
R2-0845,08:53:00,08:54:00,S7,2
R2-0845,08:57:00,08:58:00,S6,3
R2-0845,09:02:00,09:02:00,S5,4
R3-2500,25:00:00,25:00:00,S1,1
R3-2500,25:06:00,25:07:00,S5,2
R3-2500,25:10:00,25:11:00,S6,3
R3-2500,25:20:00,25:20:00,S1,4`,
  "shapes.txt": `shape_id,shape_pt_lat,shape_pt_lon,shape_pt_sequence
north,47.6019,-122.3377,1
north,47.6029,-122.3380,2
north,47.6075,-122.3431,3
north,47.6097,-122.3471,4
north,47.6111,-122.3510,5
north,47.6135,-122.3541,6
north,47.6165,-122.3550,7
north,47.6214,-122.3547,8
north,47.6215,-122.3506,9
south,47.6215,-122.3506,1
south,47.6214,-122.3547,2
south,47.6165,-122.3550,3
south,47.6135,-122.3541,4
south,47.6111,-122.3510,5
south,47.6097,-122.3471,6
south,47.6075,-122.3431,7
south,47.6029,-122.3380,8
south,47.6019,-122.3377,9`,
  "calendar.txt": `service_id,monday,tuesday,wednesday,thursday,friday,saturday,sunday,start_date,end_date
daily,1,1,1,1,1,1,1,20200101,20991231
weekday,1,1,1,1,1,0,0,20200101,20991231`,
}
