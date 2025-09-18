export type RootStackParamlist = {
    home: undefined;
    product: undefined;
};
declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamlist {}
}
}