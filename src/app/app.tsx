import * as Gtk from "@gtkx/ffi/gtk";
import {
    AdwApplicationWindow, AdwHeaderBar, AdwStatusPage,
    AdwToolbarView,
    GtkApplicationWindow,
    GtkBox,
    GtkButton,
    GtkLabel,
    quit
} from "@gtkx/react";
import { useState } from "react";
import {Provider} from "react-redux";
import {store} from "../service/Store.js";

export const App = () => {
    const [count, setCount] = useState(0);

    return (
        <Provider store={store}>
            <AdwApplicationWindow title="Dock Crate Lite" defaultWidth={800} defaultHeight={600} onClose={quit}>
                <AdwToolbarView>
                    <AdwToolbarView.AddTopBar>
                        <AdwHeaderBar />
                    </AdwToolbarView.AddTopBar>
                    <AdwStatusPage
                        vexpand
                        iconName="document-edit-symbolic"
                        title="No Containers"
                        description="Dock crate lite"
                    />
                </AdwToolbarView>
                {/*<GtkBox*/}
                {/*    orientation={Gtk.Orientation.VERTICAL}*/}
                {/*    spacing={20}*/}
                {/*    marginTop={40}*/}
                {/*    marginBottom={40}*/}
                {/*    marginStart={40}*/}
                {/*    marginEnd={40}*/}
                {/*    valign={Gtk.Align.CENTER}*/}
                {/*    halign={Gtk.Align.CENTER}*/}
                {/*>*/}
                {/*    <GtkLabel label="Welcome to GTKX!" cssClasses={["title-1"]} />*/}
                {/*    <GtkLabel label={`Count: ${count}`} cssClasses={["title-2"]} />*/}
                {/*    <GtkButton*/}
                {/*        label="Increment"*/}
                {/*        onClicked={() => setCount((c) => c + 1)}*/}
                {/*        cssClasses={["suggested-action", "pill"]}*/}
                {/*    />*/}
                {/*</GtkBox>*/}
            </AdwApplicationWindow>
        </Provider>

    );
};

export default App;
